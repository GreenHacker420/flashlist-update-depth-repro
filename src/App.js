import { Component } from "react";
import { LogBox, StyleSheet, Text, View } from "react-native";
import { FlashList } from "@shopify/flash-list";

LogBox.ignoreAllLogs();

const DATA = Array.from({ length: 30 }, (_, i) => `Row ${i + 1}`);

class Boundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.log("REPRO crashed:", error.message.slice(0, 120));
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <View style={styles.crash}>
        <Text style={styles.crashTitle}>The list crashed</Text>
        <Text style={styles.crashText}>{this.state.error.message}</Text>
      </View>
    );
  }
}

export default function App() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>FlashList 2.3.3, container size forced to keep changing</Text>
      <Boundary>
        <View style={{ flex: 1 }}>
          <FlashList
            data={DATA}
            keyExtractor={(item) => item}
            renderItem={({ item }) => <Text style={styles.row}>{item}</Text>}
          />
        </View>
      </Boundary>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff", paddingTop: 100 },
  title: { padding: 12, fontWeight: "700", color: "#111" },
  row: { padding: 14, color: "#111", borderBottomWidth: 1, borderColor: "#ddd" },
  crash: { margin: 12, padding: 12, backgroundColor: "#fde8e8", borderRadius: 8 },
  crashTitle: { color: "#9b1c1c", fontWeight: "700", marginBottom: 6 },
  crashText: { color: "#9b1c1c" },
});
