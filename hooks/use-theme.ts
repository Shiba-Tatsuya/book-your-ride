import { Theme, ThemeContext } from "@/constants/theme";
import { useContext } from "react";

/**
 * Custom hook to access theme values throughout the app
 * Must be used within a ThemeProvider
 *
 * @example
 * const { colors, fonts } = useTheme();
 * <View style={{ backgroundColor: colors.primary[500] }} />
 * <Text style={{ fontFamily: fonts.jakartaBold }}>Hello</Text>
 */
export const useTheme = (): Theme => {
  const theme = useContext(ThemeContext);

  if (!theme) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return theme;
};
