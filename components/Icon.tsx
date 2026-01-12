import { Image, ImageStyle, StyleProp } from "react-native";

import { icons } from "@constants/icons";

interface IconProps {
  name: keyof typeof icons;
  style?: StyleProp<ImageStyle>;
  width?: number;
  height?: number;
  tintColor?: string;
}

const Icon = ({ name, style, width, height, tintColor }: IconProps) => {
  return (
    <Image
      source={icons[name]}
      style={[
        {
          width: width || 24,
          height: height || 24,
          tintColor: tintColor,
        },
        style,
      ]}
      resizeMode="contain"
    />
  );
};

export default Icon;
