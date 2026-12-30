import { useRef, useState, type ComponentRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Asset, usePermissions } from 'expo-media-library';
import { captureRef } from 'react-native-view-shot';

import Button from '@/components/button';
import DraggableSticker from '@/components/draggable-sticker';
import EmojiPicker from '@/components/emoji-picker';
import ImageViewer from '@/components/image-viewer';

const PlaceholderImage = require('@/assets/images/background-image.png');

type Sticker = {
  id: number;
  emoji: string;
};

export default function Index() {
  const imageRef = useRef<ComponentRef<typeof View>>(null);
  const [permission, requestPermission] = usePermissions({ writeOnly: true });
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [isEditing, setIsEditing] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [stickers, setStickers] = useState<Sticker[]>([]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    } else {
      alert('You did not select any image.');
    }
  };

  const addSticker = (emoji: string) => {
    setStickers((current) => [...current, { id: Date.now(), emoji }]);
    setIsPickerOpen(false);
  };

  const startAgain = () => {
    setStickers([]);
    setSelectedImage(undefined);
    setIsEditing(false);
  };

  const saveOnWeb = async () => {
    const dataUrl = await captureRef(imageRef, {
      format: 'jpg',
      quality: 0.95,
      result: 'data-uri',
    });
    const link = document.createElement('a');
    link.download = 'sticker-smash.jpeg';
    link.href = dataUrl;
    link.click();
  };

  const saveOnPhone = async () => {
    if (!permission?.granted) {
      const response = await requestPermission();
      if (!response.granted) {
        alert('Please allow photo access to save your picture.');
        return;
      }
    }
    const localUri = await captureRef(imageRef, { height: 440, quality: 1 });
    await Asset.create(localUri);
    alert('Saved!');
  };

  const savePicture = async () => {
    try {
      if (Platform.OS === 'web') {
        await saveOnWeb();
      } else {
        await saveOnPhone();
      }
    } catch (error) {
      console.log(error);
      alert('Sorry, the picture could not be saved.');
    }
  };

  return (
    <View style={styles.container}>
      <View ref={imageRef} collapsable={false}>
        <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
        {stickers.map((sticker) => (
          <DraggableSticker key={sticker.id} emoji={sticker.emoji} />
        ))}
      </View>

      {isEditing ? (
        <View style={styles.footer}>
          <Button
            label="😀  Add a sticker"
            theme="primary"
            onPress={() => setIsPickerOpen(true)}
          />
          <Button label="💾  Save picture" onPress={savePicture} />
          <Button label="Start again" onPress={startAgain} />
        </View>
      ) : (
        <View style={styles.footer}>
          <Button label="📷  Choose a photo" theme="primary" onPress={pickImage} />
          <Button label="Use this photo" onPress={() => setIsEditing(true)} />
        </View>
      )}

      <EmojiPicker
        visible={isPickerOpen}
        onSelect={addSticker}
        onClose={() => setIsPickerOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Platform.OS === 'web' ? 80 : 0,
  },
  footer: {
    marginTop: 12,
  },
});