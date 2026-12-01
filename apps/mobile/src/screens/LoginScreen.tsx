import React from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useMobileLogin } from "../hooks/useMobileLogin";
import { btnPrimary, pageStyle } from "../styles";
import { cardStyle, inputStyle, theme } from "../theme";

export function LoginScreen({ onSuccess }: { onSuccess: () => void }) {
  const { identifier, setIdentifier, password, setPassword, error, submit } =
    useMobileLogin(onSuccess);
  return (
    <View style={[pageStyle, { justifyContent: "center" }]}>
      <View style={[cardStyle, { gap: 14 }]}>
        <Text style={{ fontSize: 12, fontWeight: "700", color: theme.primary }}>
          DPMS CLINICAL SUITE
        </Text>
        <Text style={{ fontSize: 22, fontWeight: "700", color: theme.text }}>
          Sign in
        </Text>
        <TextInput
          placeholder="Email or Phone"
          value={identifier}
          onChangeText={setIdentifier}
          style={inputStyle}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={inputStyle}
        />
        {!!error && (
          <Text style={{ color: theme.danger, fontSize: 13 }}>{error}</Text>
        )}
        <Pressable onPress={submit} style={btnPrimary}>
          <Text style={{ color: theme.primaryText, fontWeight: "700" }}>
            Sign In
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
