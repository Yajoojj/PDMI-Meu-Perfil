import {
    Alert,
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import RepoCard from "../components/RepoCard";
import { userProfile } from "../data/profile";

function getInitials(fullName: string) {
  const parts = fullName.trim().split(" ").filter(Boolean);
  const first = parts[0]?.[0] ?? "U";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

async function openUrl(url: string) {
  try {
    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) {
      Alert.alert("Link inválido", "Não foi possível abrir este link.");
      return;
    }
    await Linking.openURL(url);
  } catch {
    Alert.alert("Erro", "Não foi possível abrir o link.");
  }
}

export default function ProfileScreen() {
  const hasAvatar = Boolean(userProfile.avatar);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        {hasAvatar ? (
          <Image source={userProfile.avatar!} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarPlaceholderText}>
              {getInitials(userProfile.name)}
            </Text>
          </View>
        )}

        <Text style={styles.name}>{userProfile.name}</Text>
        <Text style={styles.username}>@{userProfile.username}</Text>
        <Text style={styles.bio}>{userProfile.bio}</Text>

        <View style={styles.badgesRow}>
          {userProfile.socials.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => openUrl(item.url)}
              activeOpacity={0.8}
              style={styles.badgeButton}
              accessibilityRole="button"
              accessibilityLabel={`Abrir ${item.label}`}
            >
              <Image
                source={{ uri: item.badgeImageUrl }}
                style={styles.badgeImage}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.repositories}</Text>
          <Text style={styles.statLabel}>Repos</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.followers}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{userProfile.following}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pinned Repositories</Text>
        {userProfile.pinnedRepos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tech Arsenal</Text>

        <View style={styles.techGrid}>
          <View style={styles.techColumn}>
            <Text style={styles.techTitle}>Backend & Core</Text>
            <View style={styles.chips}>
              {userProfile.techArsenal.backendAndCore.map((label) => (
                <View key={label} style={styles.chip}>
                  <Text style={styles.chipText}>{label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.techColumn}>
            <Text style={styles.techTitle}>Frontend & UI</Text>
            <View style={styles.chips}>
              {userProfile.techArsenal.frontendAndUi.map((label) => (
                <View key={label} style={styles.chip}>
                  <Text style={styles.chipText}>{label}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.techColumn}>
            <Text style={styles.techTitle}>Tools & Cloud</Text>
            <View style={styles.chips}>
              {userProfile.techArsenal.toolsAndCloud.map((label) => (
                <View key={label} style={styles.chip}>
                  <Text style={styles.chipText}>{label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Projects</Text>

        {userProfile.projects.map((project) => (
          <TouchableOpacity
            key={project.id}
            style={styles.projectCard}
            activeOpacity={0.85}
            onPress={() => openUrl(project.url)}
          >
            <Text style={styles.projectName}>{project.name}</Text>
            <Text style={styles.projectStack}>{project.stack}</Text>
            <Text style={styles.projectDescription}>{project.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Current Studies</Text>
        <View style={styles.studyList}>
          {userProfile.currentStudies.map((item) => (
            <View key={item} style={styles.studyItem}>
              <Text style={styles.studyBullet}>•</Text>
              <Text style={styles.studyText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Dica: edite o arquivo data/profile.ts para trocar sua foto e dados.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1117",
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  header: {
    alignItems: "center",
    paddingVertical: 8,
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 52,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#30363d",
  },
  avatarPlaceholder: {
    width: 104,
    height: 104,
    borderRadius: 52,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#30363d",
    backgroundColor: "#161b22",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarPlaceholderText: {
    color: "#c9d1d9",
    fontSize: 32,
    fontWeight: "800",
  },
  name: {
    color: "#c9d1d9",
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  username: {
    color: "#8b949e",
    marginTop: 4,
    marginBottom: 10,
  },
  bio: {
    color: "#c9d1d9",
    textAlign: "center",
    lineHeight: 18,
    maxWidth: 520,
  },
  badgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 14,
  },
  badgeButton: {
    marginHorizontal: 6,
    marginBottom: 10,
  },
  badgeImage: {
    height: 28,
    width: 140,
    resizeMode: "contain",
  },
  stats: {
    marginTop: 16,
    backgroundColor: "#161b22",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  statDivider: {
    width: 1,
    height: 34,
    backgroundColor: "#30363d",
  },
  statValue: {
    color: "#c9d1d9",
    fontSize: 18,
    fontWeight: "800",
  },
  statLabel: {
    color: "#8b949e",
    marginTop: 2,
    fontSize: 12,
  },
  section: {
    marginTop: 18,
  },
  sectionTitle: {
    color: "#c9d1d9",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 10,
  },
  techGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  techColumn: {
    width: "100%",
    backgroundColor: "#161b22",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  techTitle: {
    color: "#58a6ff",
    fontWeight: "800",
    marginBottom: 10,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  chip: {
    backgroundColor: "#0d1117",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    color: "#c9d1d9",
    fontSize: 12,
  },
  projectCard: {
    backgroundColor: "#161b22",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  projectName: {
    color: "#58a6ff",
    fontWeight: "800",
    fontSize: 16,
  },
  projectStack: {
    color: "#8b949e",
    marginTop: 4,
    fontSize: 12,
  },
  projectDescription: {
    color: "#c9d1d9",
    marginTop: 8,
    lineHeight: 18,
  },
  studyList: {
    backgroundColor: "#161b22",
    borderWidth: 1,
    borderColor: "#30363d",
    borderRadius: 12,
    padding: 12,
  },
  studyItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  studyBullet: {
    color: "#8b949e",
    marginRight: 8,
    marginTop: 1,
  },
  studyText: {
    color: "#c9d1d9",
    flex: 1,
    lineHeight: 18,
  },
  footer: {
    marginTop: 6,
    alignItems: "center",
  },
  footerText: {
    color: "#8b949e",
    fontSize: 12,
    textAlign: "center",
  },
});
