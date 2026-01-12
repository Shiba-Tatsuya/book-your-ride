import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { InputFieldProps } from "@/types/type";
import { useTheme } from "@hooks/use-theme";

const InputField = ({
  label,
  icon,
  secureTextEntry = false,
  labelStyle,
  containerStyle,
  inputStyle,
  iconStyle,
  className,
  showError,
  errorMessage,
  ...props
}: InputFieldProps) => {
  const { colors, fonts } = useTheme();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.wrapper}>
          <Text
            style={[
              styles.label,
              { fontFamily: fonts.jakartaSemiBold },
              labelStyle,
            ]}
          >
            {label}
          </Text>
          <View
            style={[
              styles.inputContainer,
              {
                backgroundColor: colors.secondary[100],
                borderColor: showError
                  ? colors.danger[500]
                  : colors.secondary[100],
              },
              containerStyle,
            ]}
          >
            {icon && <Image source={icon} style={[styles.icon, iconStyle]} />}
            <TextInput
              style={[
                styles.input,
                { fontFamily: fonts.jakartaSemiBold },
                inputStyle,
              ]}
              secureTextEntry={secureTextEntry}
              placeholderTextColor={colors.secondary[500]}
              {...props}
            />
          </View>
          {showError && errorMessage && (
            <Text
              style={[
                styles.errorText,
                {
                  fontFamily: fonts.jakartaMedium,
                  color: colors.danger[500],
                },
              ]}
            >
              {errorMessage}
            </Text>
          )}
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 8,
    width: "100%",
  },
  label: {
    fontSize: 18,
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    position: "relative",
    borderRadius: 9999,
    borderWidth: 1,
  },
  icon: {
    width: 24,
    height: 24,
    marginLeft: 16,
  },
  input: {
    borderRadius: 9999,
    padding: 16,
    fontSize: 15,
    flex: 1,
    textAlign: "left",
  },
  errorText: {
    fontSize: 14,
    marginTop: 4,
    marginLeft: 4,
  },
});

export default InputField;
