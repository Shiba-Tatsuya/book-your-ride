import { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "white",
    },
    headerImageContainer: {
      position: "relative",
      width: "100%",
      height: 250,
    },
    headerImage: {
      zIndex: 0,
      width: "100%",
      height: 250,
    },
    headerText: {
      fontSize: 24,
      color: "black",
      fontFamily: theme.fonts.jakartaSemiBold,
      position: "absolute",
      bottom: 20,
      left: 20,
    },
    formContainer: {
      padding: 20,
    },
    footerLink: {
      fontSize: 18,
      textAlign: "center",
      color: theme.colors.general[200],
      marginTop: 40,
    },
    signInText: {
      color: theme.colors.primary[500],
    },
    modalContainer: {
      backgroundColor: "white",
      paddingHorizontal: 28,
      paddingVertical: 36,
      borderRadius: 16,
      minHeight: 300,
    },
    modalTitle: {
      fontFamily: theme.fonts.jakartaExtraBold,
      fontSize: 24,
      marginBottom: 8,
    },
    modalText: {
      fontFamily: theme.fonts.jakarta,
      marginBottom: 20,
    },
    successImage: {
      width: 110,
      height: 110,
      alignSelf: "center",
      marginVertical: 20,
    },
    successTitle: {
      fontSize: 30,
      fontFamily: theme.fonts.jakartaBold,
      textAlign: "center",
    },
    successText: {
      fontSize: 16,
      color: "#9CA3AF", // gray-400
      fontFamily: theme.fonts.jakarta,
      textAlign: "center",
      marginTop: 8,
    },
    errorText: {
      color: "#EF4444", // red-500
      fontSize: 14,
      marginTop: 4,
    },
  });
