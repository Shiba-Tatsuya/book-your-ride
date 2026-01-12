import { StyleSheet, View } from "react-native";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";

import Icon from "@/components/Icon";
import { GoogleInputProps } from "@/types/type";
import { useTheme } from "@hooks/use-theme";

const googlePlacesApiKey = process.env.EXPO_PUBLIC_PLACES_API_KEY;

const GoogleTextInput = ({
  icon,
  initialLocation,
  containerStyle,
  textInputBackgroundColor,
  handlePress,
}: GoogleInputProps) => {
  const { colors, fonts } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <GooglePlacesAutocomplete
        fetchDetails={true}
        placeholder="Search"
        debounce={200}
        styles={{
          textInputContainer: {
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 20,
            marginHorizontal: 20,
            position: "relative",
            shadowColor: colors.secondary[300],
          },
          textInput: {
            backgroundColor: textInputBackgroundColor || "#FFFFFF",
            fontSize: 16,
            fontWeight: "600",
            marginTop: 5,
            width: "100%",
            borderRadius: 200,
            fontFamily: fonts.jakartaSemiBold,
          },
          listView: {
            backgroundColor: textInputBackgroundColor || "#FFFFFF",
            position: "relative",
            top: 0,
            width: "100%",
            borderRadius: 10,
            shadowColor: colors.secondary[300],
            zIndex: 99,
          },
        }}
        onPress={(data, details = null) => {
          handlePress({
            latitude: details?.geometry.location.lat!,
            longitude: details?.geometry.location.lng!,
            address: data.description,
          });
        }}
        query={{
          key: googlePlacesApiKey,
          language: "en",
        }}
        renderLeftButton={() => (
          <View style={styles.iconContainer}>
            <Icon name={icon || "search"} width={24} height={24} />
          </View>
        )}
        textInputProps={{
          placeholderTextColor: colors.secondary[500],
          placeholder: initialLocation ?? "Where do you want to go?",
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 50,
    borderRadius: 12,
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 24,
    height: 24,
  },
  icon: {
    width: 24,
    height: 24,
  },
});

export default GoogleTextInput;
