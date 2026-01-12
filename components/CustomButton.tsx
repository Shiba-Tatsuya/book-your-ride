import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

import { useTheme } from "@/hooks/use-theme";
import { ButtonProps } from "@/types/type";

const CustomButton = ({
  onPress,
  title,
  bgVariant = "primary",
  textVariant = "default",
  IconLeft,
  IconRight,
  style,
  loading,
  ...props
}: ButtonProps) => {
  const { colors, fonts } = useTheme();

  // Get background color based on variant
  const getBgVariantStyle = (): ViewStyle => {
    switch (bgVariant) {
      case "secondary":
        return { backgroundColor: colors.secondary[500] };
      case "danger":
        return { backgroundColor: colors.danger[500] };
      case "success":
        return { backgroundColor: colors.success[500] };
      case "outline":
        return {
          backgroundColor: "transparent",
          borderWidth: 0.5,
          borderColor: colors.secondary[300],
        };
      default:
        return { backgroundColor: colors.primary[500] };
    }
  };

  // Get text color based on variant
  const getTextVariantStyle = (): TextStyle => {
    switch (textVariant) {
      case "primary":
        return { color: "#000000" };
      case "secondary":
        return { color: colors.secondary[100] };
      case "danger":
        return { color: colors.danger[100] };
      case "success":
        return { color: colors.success[100] };
      default:
        return { color: "#FFFFFF" };
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading || props.disabled}
      style={[styles.button, getBgVariantStyle(), style]}
      {...props}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={textVariant === "primary" ? "#000000" : "#FFFFFF"}
          style={{ marginHorizontal: 10 }}
        />
      )}
      {IconLeft && <IconLeft />}
      <Text
        style={[
          styles.text,
          getTextVariantStyle(),
          { fontFamily: fonts.jakartaBold },
        ]}
      >
        {title}
      </Text>
      {IconRight && <IconRight />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: "100%",
    borderRadius: 9999, // Full rounded
    paddingVertical: 12,
    paddingHorizontal: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default CustomButton;
