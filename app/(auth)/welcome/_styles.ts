import { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "white",
    },
    skipButton: {
      width: "100%",
      justifyContent: "flex-end",
      alignItems: "flex-end",
      padding: 20,
    },
    skipText: {
      color: "black",
      fontSize: 16,
      fontFamily: theme.fonts.jakartaBold,
    },
    dot: {
      width: 32,
      height: 4,
      marginHorizontal: 4,
      backgroundColor: "#E2E8F0",
      borderRadius: 999,
    },
    activeDot: {
      width: 32,
      height: 4,
      marginHorizontal: 4,
      backgroundColor: theme.colors.primary[500],
      borderRadius: 999,
    },
    slide: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
    },
    image: {
      width: "100%",
      height: 300,
    },
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      marginTop: 40,
    },
    title: {
      color: "black",
      fontSize: 30,
      fontWeight: "bold",
      marginHorizontal: 40,
      textAlign: "center",
    },
    description: {
      fontSize: 16,
      fontFamily: theme.fonts.jakartaSemiBold,
      textAlign: "center",
      color: theme.colors.general[200],
      marginHorizontal: 40,
      marginTop: 12,
    },
    buttonContainer: {
      width: "91.666667%", // w-11/12
      marginTop: 40,
      marginBottom: 20,
    },
  });
