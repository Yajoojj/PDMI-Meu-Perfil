import { StyleSheet, Text, View } from "react-native";
import type { Repo } from "../types/User";

type Props = {
  repo: Repo;
};

export default function RepoCard({ repo }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{repo.name}</Text>
      <Text style={styles.description}>{repo.description}</Text>
      <View style={styles.footer}>
        <View style={styles.dot} />
        <Text style={styles.language}>{repo.language}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#161b22",
    borderWidth: 1,
    borderColor: "#30363d",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    color: "#58a6ff",
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 6,
  },
  description: {
    color: "#c9d1d9",
    lineHeight: 18,
  },
  footer: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#8b949e",
    marginRight: 8,
  },
  language: {
    color: "#8b949e",
    fontSize: 12,
  },
});
