import React from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import {
  configureApiClient,
  useHospitals,
  useSelectHospital,
} from "@dpms/api-client";
import { en } from "@dpms/config";
import { cardStyle, theme } from "../theme";

export function HospitalSelectScreen({ onSelect }: { onSelect: () => void }) {
  const { data: hospitals = [] } = useHospitals();
  const select = useSelectHospital();

  async function choose(id: string) {
    configureApiClient({ hospitalId: id });
    await select.mutateAsync(id);
    onSelect();
  }

  return (
    <View style={{ flex: 1, padding: 20, gap: 14, backgroundColor: theme.bg }}>
      <Text style={{ fontSize: 20, fontWeight: "700", color: theme.text }}>
        {en.selectHospital}
      </Text>
      <FlatList
        data={hospitals}
        keyExtractor={(h) => String(h.id)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => choose(String(item.id))}
            style={[cardStyle, { marginBottom: 10 }]}
          >
            <Text
              style={{ fontSize: 16, fontWeight: "700", color: theme.text }}
            >
              {String(item.name)}
            </Text>
            <Text style={{ color: theme.muted, fontSize: 13, marginTop: 2 }}>
              {String(item.city)}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
