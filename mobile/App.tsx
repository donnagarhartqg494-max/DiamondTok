import React, { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Tab = "Главная" | "Поиск" | "Создать" | "Входящие" | "Профиль";
type ThemeName = "Ночная" | "Графит" | "Светлая";

const palette = {
  Ночная: { bg: "#080B12", panel: "#111725", card: "#172235", text: "#F5F7FB", muted: "#8995A8", accent: "#36D6E7", border: "#263449" },
  Графит: { bg: "#111214", panel: "#1B1D20", card: "#25282D", text: "#F5F5F5", muted: "#A0A4AA", accent: "#A78BFA", border: "#363A40" },
  Светлая: { bg: "#F3F6FA", panel: "#FFFFFF", card: "#E8EEF5", text: "#111827", muted: "#64748B", accent: "#0891B2", border: "#D5DEE8" },
};

const posts = [
  { user: "@diamond_creator", title: "Добро пожаловать в DiamondTok ✨", tag: "#diamondtok #новое", symbol: "◆", color: "#143A53" },
  { user: "@creator_world", title: "Покажи своё лучшее видео!", tag: "#творчество #видео", symbol: "▶", color: "#42285C" },
  { user: "@tok_news", title: "Тут скоро появятся новые события", tag: "#обновление #сообщество", symbol: "✦", color: "#4A3040" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("Главная");
  const [themeName, setThemeName] = useState<ThemeName>("Ночная");
  const [premium, setPremium] = useState(false);
  const [liked, setLiked] = useState<number[]>([]);
  const colors = useMemo(() => palette[themeName], [themeName]);

  const openTikTokInfo = () => Alert.alert(
    "Подключение TikTok",
    "Здесь будет официальный вход TikTok Login Kit после регистрации приложения у TikTok for Developers. Пароль TikTok DiamondTok не запрашивает."
  );

  const Header = () => (
    <View style={styles.header}>
      <View>
        <Text style={[styles.brand, { color: colors.text }]}>DIAMOND<Text style={{ color: colors.accent }}>TOK</Text></Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Твоя лента. Твой стиль.</Text>
      </View>
      <Pressable onPress={() => setTab("Профиль")} style={[styles.avatar, { backgroundColor: colors.card, borderColor: colors.accent }]}>
        <Text style={{ color: colors.accent, fontWeight: "900" }}>D</Text>
      </Pressable>
    </View>
  );

  const renderFeed = () => (
    <ScrollView contentContainerStyle={styles.feed}>
      <View style={[styles.promo, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.promoEyebrow, { color: colors.accent }]}>DIAMOND PREMIUM</Text>
          <Text style={[styles.promoTitle, { color: colors.text }]}>Больше стиля. Больше Diamond.</Text>
          <Text style={[styles.small, { color: colors.muted }]}>Открой настройки своего профиля и персонализируй приложение.</Text>
          <Pressable onPress={() => setTab("Профиль")} style={[styles.pillButton, { backgroundColor: colors.accent }]}>
            <Text style={styles.pillButtonText}>Подробнее</Text>
          </Pressable>
        </View>
        <Text style={[styles.gem, { color: colors.accent }]}>◆</Text>
      </View>
      {posts.map((post, index) => (
        <View key={post.user} style={[styles.post, { backgroundColor: colors.panel, borderColor: colors.border }]}>
          <View style={[styles.videoMock, { backgroundColor: post.color }]}>
            <Text style={styles.videoSymbol}>{post.symbol}</Text>
            <Text style={styles.demoLabel}>ПРЕВЬЮ · ДЕМО</Text>
            <Text style={styles.videoCaption}>{post.title}</Text>
          </View>
          <View style={styles.postMeta}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.postUser, { color: colors.text }]}>{post.user}</Text>
              <Text style={[styles.small, { color: colors.muted }]}>{post.tag}</Text>
            </View>
            <Pressable onPress={() => setLiked(old => old.includes(index) ? old.filter(x => x !== index) : [...old, index])} style={styles.likeButton}>
              <Text style={{ fontSize: 22, color: liked.includes(index) ? "#FF5D83" : colors.text }}>{liked.includes(index) ? "♥" : "♡"}</Text>
              <Text style={[styles.small, { color: colors.muted }]}>{liked.includes(index) ? "Нравится" : "Лайк"}</Text>
            </Pressable>
          </View>
        </View>
      ))}
      <Text style={[styles.disclaimer, { color: colors.muted }]}>Демонстрационная лента: реальные видео TikTok и публикация пока не подключены.</Text>
    </ScrollView>
  );

  const renderProfile = () => (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={[styles.profileCard, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        <View style={[styles.bigAvatar, { backgroundColor: colors.card, borderColor: colors.accent }]}><Text style={{ color: colors.accent, fontSize: 30, fontWeight: "900" }}>D</Text></View>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Твой Diamond-профиль</Text>
        <Text style={[styles.small, { color: colors.muted }]}>Аккаунт приложения пока не подключён</Text>
        <Pressable onPress={openTikTokInfo} style={[styles.primaryButton, { backgroundColor: colors.accent }]}>
          <Text style={styles.primaryButtonText}>Подключить TikTok</Text>
        </Pressable>
      </View>
      <View style={[styles.section, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Diamond Premium</Text>
        <Text style={[styles.small, { color: colors.muted }]}>{premium ? "Демо-статус включён на этом устройстве." : "Дополнительные темы и оформление приложения."}</Text>
        <Pressable onPress={() => setPremium(!premium)} style={[styles.rowButton, { borderColor: colors.border }]}>
          <Text style={[styles.rowText, { color: colors.text }]}>{premium ? "Отключить демо Premium" : "Включить демо Premium"}</Text>
          <Text style={{ color: colors.accent }}>◆</Text>
        </Pressable>
        <Text style={[styles.disclaimer, { color: colors.muted }]}>Это демонстрационный переключатель, не оплата и не настоящая подписка.</Text>
      </View>
      <View style={[styles.section, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Оформление</Text>
        {(["Ночная", "Графит", "Светлая"] as ThemeName[]).map(name => (
          <Pressable key={name} onPress={() => setThemeName(name)} style={[styles.rowButton, { borderColor: colors.border }]}>
            <Text style={[styles.rowText, { color: colors.text }]}>{name}</Text>
            <Text style={{ color: themeName === name ? colors.accent : colors.muted }}>{themeName === name ? "✓ Выбрана" : "Выбрать"}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable onPress={openTikTokInfo} style={[styles.rowButton, { borderColor: colors.border }]}>
        <Text style={[styles.rowText, { color: colors.text }]}>Официальная авторизация TikTok</Text>
        <Text style={{ color: colors.accent }}>›</Text>
      </Pressable>
    </ScrollView>
  );

  const renderOther = () => {
    const copy: Record<Tab, [string, string]> = {
      Главная: ["Главная", ""],
      Поиск: ["Поиск", "Раздел поиска будет подключён к разрешённым источникам контента."],
      Создать: ["Создать", "Инструменты загрузки видео появятся после реализации безопасного медиапроцесса."],
      Входящие: ["Входящие", "Уведомления и сообщения пока не подключены."],
      Профиль: ["Профиль", ""],
    };
    return <View style={styles.centerPage}><Text style={[styles.sectionTitle, { color: colors.text }]}>{copy[tab][0]}</Text><Text style={[styles.small, { color: colors.muted, textAlign: "center" }]}>{copy[tab][1]}</Text></View>;
  };

  const tabs: { name: Tab; icon: string }[] = [
    { name: "Главная", icon: "⌂" }, { name: "Поиск", icon: "⌕" }, { name: "Создать", icon: "+" }, { name: "Входящие", icon: "♡" }, { name: "Профиль", icon: "●" },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]}>
      <StatusBar barStyle={themeName === "Светлая" ? "dark-content" : "light-content"} />
      <Header />
      <View style={styles.content}>
        {tab === "Главная" ? renderFeed() : tab === "Профиль" ? renderProfile() : renderOther()}
      </View>
      <View style={[styles.tabBar, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        {tabs.map(item => (
          <Pressable key={item.name} onPress={() => setTab(item.name)} style={styles.tabItem}>
            <Text style={{ fontSize: item.name === "Создать" ? 27 : 22, color: tab === item.name ? colors.accent : colors.muted, fontWeight: "700" }}>{item.icon}</Text>
            <Text style={{ fontSize: 9, color: tab === item.name ? colors.accent : colors.muted }}>{item.name}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 13, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { fontSize: 23, fontWeight: "900", letterSpacing: 1.1 },
  subtitle: { fontSize: 11, marginTop: 2 },
  avatar: { width: 39, height: 39, borderRadius: 20, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  content: { flex: 1 },
  feed: { paddingHorizontal: 14, paddingBottom: 18, gap: 13 },
  promo: { borderWidth: 1, borderRadius: 18, padding: 16, flexDirection: "row", alignItems: "center" },
  promoEyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.3 },
  promoTitle: { fontSize: 17, fontWeight: "800", marginTop: 5, marginBottom: 5, maxWidth: 230 },
  small: { fontSize: 11, lineHeight: 16 },
  gem: { fontSize: 47, marginLeft: 8 },
  pillButton: { alignSelf: "flex-start", borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8, marginTop: 11 },
  pillButtonText: { color: "#061018", fontWeight: "900", fontSize: 11 },
  post: { borderRadius: 18, overflow: "hidden", borderWidth: 1 },
  videoMock: { height: 330, alignItems: "center", justifyContent: "center", padding: 20 },
  videoSymbol: { fontSize: 54, color: "#FFFFFF", opacity: 0.9 },
  demoLabel: { color: "#FFFFFF", fontSize: 9, letterSpacing: 2, marginTop: 9, opacity: 0.75 },
  videoCaption: { color: "#FFFFFF", fontSize: 17, fontWeight: "800", textAlign: "center", marginTop: 16 },
  postMeta: { padding: 13, flexDirection: "row", alignItems: "center" },
  postUser: { fontSize: 13, fontWeight: "800", marginBottom: 3 },
  likeButton: { alignItems: "center", minWidth: 55 },
  disclaimer: { fontSize: 10, lineHeight: 15, marginTop: 6 },
  page: { padding: 14, paddingBottom: 22, gap: 13 },
  profileCard: { alignItems: "center", borderWidth: 1, borderRadius: 18, padding: 20 },
  bigAvatar: { width: 74, height: 74, borderRadius: 38, borderWidth: 2, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: "800", marginBottom: 6 },
  primaryButton: { borderRadius: 20, paddingHorizontal: 18, paddingVertical: 11, marginTop: 15 },
  primaryButtonText: { color: "#061018", fontWeight: "900", fontSize: 12 },
  section: { borderWidth: 1, borderRadius: 16, padding: 15 },
  rowButton: { minHeight: 46, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 10 },
  rowText: { fontSize: 12, fontWeight: "600" },
  centerPage: { flex: 1, alignItems: "center", justifyContent: "center", padding: 30, gap: 9 },
  tabBar: { borderTopWidth: 1, flexDirection: "row", paddingTop: 8, paddingBottom: 7 },
  tabItem: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3 },
});