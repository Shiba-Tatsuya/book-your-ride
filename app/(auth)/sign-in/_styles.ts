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
    signUpText: {
      color: theme.colors.primary[500],
    },
  });
