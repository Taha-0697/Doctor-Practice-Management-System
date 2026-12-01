import React from "react";
import { Pressable, Text, View } from "react-native";
import { useAppointments, useEarningsSummary } from "@dpms/api-client";
import {
  labelStyle,
  pageStyle,
  pillBtn,
  rowBetween,
  valueStyle,
} from "../styles";
import { cardStyle, theme } from "../theme";

export function DashboardScreen({
  onSwitchHospital,
}: {
  onSwitchHospital: () => void;
}) {
  const { data: appts = [] } = useAppointments();
  const { data: earnings } = useEarningsSummary();
  const net = ((earnings?.netIncome ?? 0) / 100).toLocaleString();

  return (
    <View style={pageStyle}>
      <View style={rowBetween}>
        <Text style={{ fontSize: 22, fontWeight: "700", color: theme.text }}>
          Practice Dashboard
        </Text>
        <Pressable onPress={onSwitchHospital} style={pillBtn}>
          <Text
            style={{ color: theme.primary, fontWeight: "700", fontSize: 13 }}
          >
            Switch
          </Text>
        </Pressable>
      </View>
      <View style={cardStyle}>
        <Text style={labelStyle}>APPOINTMENTS TODAY</Text>
        <Text style={valueStyle}>{appts.length}</Text>
      </View>
      <View style={cardStyle}>
        <Text style={labelStyle}>NET INCOME</Text>
        <Text style={[valueStyle, { color: theme.primary }]}>Rs {net}</Text>
      </View>
    </View>
  );
}
