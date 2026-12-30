import { Platform, StyleSheet, Text } from 'react-native';
import {
    GestureDetector,
    usePanGesture,
    useSimultaneousGestures,
    useTapGesture,
} from 'react-native-gesture-handler';
import Animated, {
    clamp,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

const SIZE = 96;
const START = 16;
const PHOTO_WIDTH = 320;
const PHOTO_HEIGHT = Platform.OS === 'web' ? 220 : 440;

type Props = {
  emoji: string;
};

export default function DraggableSticker({ emoji }: Props) {
  const x = useSharedValue(START);
  const y = useSharedValue(START);
  const scale = useSharedValue(1);

  const drag = usePanGesture({
    onUpdate: (event) => {
      x.set(clamp(x.get() + event.changeX, 0, PHOTO_WIDTH - SIZE));
      y.set(clamp(y.get() + event.changeY, 0, PHOTO_HEIGHT - SIZE));
    },
  });

  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      scale.set(withSpring(scale.get() > 1.25 ? 1 : 1.5));
    },
  });

  const gesture = useSimultaneousGestures(drag, doubleTap);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.get() },
      { translateY: y.get() },
      { scale: scale.get() },
    ],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.box, animatedStyle]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 64,
    userSelect: 'none',
  },
});