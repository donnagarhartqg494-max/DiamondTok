import React, { useEffect, useMemo, useState } from "react";
import {
  Alert, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet,
  Text, TextInput, View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useVideoPlayer, VideoView } from "expo-video";

type Tab = "Главная" | "Поиск" | "Создать" | "Входящие" | "Профиль";
type ThemeName = "Ночная" | "Графит" | "Светлая";
type Clip = { id: string; user: string; caption: string; tags: string; uri: string };

const palette = {
  Ночная: { bg: "#080B12", panel: "#111725", card: "#172235", text: "#F5F7FB", muted: "#8995A8", accent: "#36D6E7", border: "#263449" },
  Графит: { bg: "#111214", panel: "#1B1D20", card: "#25282D", text: "#F5F5F5", muted: "#A0A4AA", accent: "#A78BFA", border: "#363A40" },
  Светлая: { bg: "#F3F6FA", panel: "#FFFFFF", card: "#E8EEF5", text: "#111827", muted: "#64748B", accent: "#0891B2", border: "#D5DEE8" },
};

const sampleClips: Clip[] = [
  {
    id: "sample-1",
    user: "@diamondtok",
    caption: "Первое видео в DiamondTok ✨",
    tags: "#diamondtok #первоеВидео",
    uri: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
];

function ClipPlayer({ clip, colors }: { clip: Clip; colors: typeof palette[ThemeName] }) {
  const player = useVideoPlayer({ uri: clip.uri }, p => { p.loop = true; });
  return (
    <View style={[styles.videoFrame, { backgroundColor: "#05070B" }]}>
      <VideoView player={player} style={styles.video} nativeControls contentFit="cover" />
      <View style={styles.videoOverlay}>
        <Text style={styles.videoOverlayTitle}>{clip.caption}</Text>
        <Text style={styles.videoOverlayTags}>{clip.tags}</Text>
      </View>
    </View>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Главная");
  const [themeName, setThemeName] = useState<ThemeName>("Ночная");
  const [premiumDemo, setPremiumDemo] = useState(false);
  const [liked, setLiked] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [pickedVideo, setPickedVideo] = useState<Clip | null>(null);
  const [clips, setClips] = useState<Clip[]>(sampleClips);
  const [loading, setLoading] = useState(true);
  const colors = useMemo(() => palette[themeName], [themeName]);

  useEffect(() => {
    (async () => {
      try {
        const [savedTheme, savedLikes, savedPremium] = await Promise.all([
          AsyncStorage.getItem("diamondtok.theme"),
          AsyncStorage.getItem("diamondtok.likes"),
          AsyncStorage.getItem("diamondtok.premiumDemo"),
        ]);
        if (savedTheme && savedTheme in palette) setThemeName(savedTheme as ThemeName);
        if (savedLikes) setLiked(JSON.parse(savedLikes));
        if (savedPremium) setPremiumDemo(savedPremium === "true");
      } catch {
        // App remains usable if local preferences cannot be read.
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => { AsyncStorage.setItem("diamondtok.theme", themeName).catch(() => {}); }, [themeName]);
  useEffect(() => { AsyncStorage.setItem("diamondtok.likes", JSON.stringify(liked)).catch(() => {}); }, [liked]);
  useEffect(() => { AsyncStorage.setItem("diamondtok.premiumDemo", String(premiumDemo)).catch(() => {}); }, [premiumDemo]);

  const openTikTokInfo = () => Alert.alert(
    "Подключение TikTok",
    "Для настоящего входа нужно зарегистрировать DiamondTok в TikTok for Developers и пройти проверку Login Kit. Приложение никогда не попросит у тебя пароль TikTok."
  );

  const chooseVideo = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Нужен доступ к медиатеке", "Разреши доступ к фото и видео в настройках устройства.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["videos"],
      allowsEditing: false,
      quality: 1,
    });
    if (result.canceled || !result.assets[0]) return;
    const asset = result.assets[0];
    const clip: Clip = {
      id: `local-${Date.now()}`,
      user: "@you",
      caption: asset.fileName || "Моё видео",
      tags: "#моёВидео #diamondtok",
      uri: asset.uri,
    };
    setPickedVideo(clip);
    setTab("Создать");
  };

  const publishLocalPreview = () => {
    if (!pickedVideo) return;
    setClips(current => [pickedVideo, ...current]);
    setPickedVideo(null);
    setTab("Главная");
    Alert.alert("Добавлено в ленту", "Видео добавлено только в локальную демо-ленту на этом устройстве. Для публикации другим людям нужен сервер.");
  };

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

  const renderFeed = () => {
    const visible = clips.filter(c => (c.caption + c.user + c.tags).toLowerCase().includes(query.toLowerCase()));
    return (
      <ScrollView contentContainerStyle={styles.feed}>
        <View style={[styles.promo, { backgroundColor: colors.panel, borderColor: colors.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.promoEyebrow, { color: colors.accent }]}>DIAMOND PREMIUM</Text>
            <Text style={[styles.promoTitle, { color: colors.text }]}>Больше стиля. Больше Diamond.</Text>
            <Text style={[styles.small, { color: colors.muted }]}>Персонализируй приложение в своём профиле.</Text>
            <Pressable onPress={() => setTab("Профиль")} style={[styles.pillButton, { backgroundColor: colors.accent }]}>
              <Text style={styles.pillButtonText}>Подробнее</Text>
            </Pressable>
          </View>
          <Text style={[styles.gem, { color: colors.accent }]}>◆</Text>
        </View>
        {visible.map(clip => (
          <View key={clip.id} style={[styles.post, { backgroundColor: colors.panel, borderColor: colors.border }]}>
            <View style={styles.postHeader}><Text style={[styles.postUser, { color: colors.text }]}>{clip.user}</Text></View>
            <ClipPlayer clip={clip} colors={colors} />
            <View style={styles.postMeta}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.postCaption, { color: colors.text }]}>{clip.caption}</Text>
                <Text style={[styles.small, { color: colors.muted }]}>{clip.tags}</Text>
              </View>
              <Pressable onPress={() => setLiked(old => old.includes(clip.id) ? old.filter(x => x !== clip.id) : [...old, clip.id])} style={styles.likeButton}>
                <Text style={{ fontSize: 24, color: liked.includes(clip.id) ? "#FF5D83" : colors.text }}>{liked.includes(clip.id) ? "♥" : "♡"}</Text>
                <Text style={[styles.small, { color: colors.muted }]}>{liked.includes(clip.id) ? "Лайк" : "Нравится"}</Text>
              </Pressable>
            </View>
          </View>
        ))}
        <Text style={[styles.disclaimer, { color: colors.muted }]}>В ленте сейчас тестовый ролик и выбранные на устройстве видео. Общая публикация и сервер ещё не подключены.</Text>
      </ScrollView>
    );
  };

  const renderCreate = () => (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={[styles.section, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Создать видео</Text>
        <Text style={[styles.small, { color: colors.muted }]}>Выбери ролик из медиатеки. Он останется на устройстве, пока не будет подключён сервер публикаций.</Text>
        <Pressable onPress={chooseVideo} style={[styles.primaryButton, { backgroundColor: colors.accent }]}>
          <Text style={styles.primaryButtonText}>Выбрать видео</Text>
        </Pressable>
      </View>
      {pickedVideo ? (
        <View style={[styles.section, { backgroundColor: colors.panel, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Предпросмотр</Text>
          <ClipPlayer clip={pickedVideo} colors={colors} />
          <Pressable onPress={publishLocalPreview} style={[styles.primaryButton, { backgroundColor: colors.accent }]}>
            <Text style={styles.primaryButtonText}>Добавить в мою демо-ленту</Text>
          </Pressable>
          <Pressable onPress={() => setPickedVideo(null)} style={styles.secondaryButton}>
            <Text style={[styles.rowText, { color: colors.text }]}>Отменить</Text>
          </Pressable>
        </View>
      ) : null}
    </ScrollView>
  );

  const renderProfile = () => (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={[styles.profileCard, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        <View style={[styles.bigAvatar, { backgroundColor: colors.card, borderColor: colors.accent }]}><Text style={{ color: colors.accent, fontSize: 30, fontWeight: "900" }}>D</Text></View>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Твой Diamond-профиль</Text>
        <Text style={[styles.small, { color: colors.muted }]}>Локальный профиль приложения</Text>
        <Pressable onPress={openTikTokInfo} style={[styles.primaryButton, { backgroundColor: colors.accent }]}>
          <Text style={styles.primaryButtonText}>Подключить TikTok</Text>
        </Pressable>
      </View>
      <View style={[styles.section, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Diamond Premium</Text>
        <Text style={[styles.small, { color: colors.muted }]}>{premiumDemo ? "Демо-режим включён на этом устройстве." : "Дополнительные темы и оформление приложения."}</Text>
        <Pressable onPress={() => setPremiumDemo(!premiumDemo)} style={[styles.rowButton, { borderColor: colors.border }]}>
          <Text style={[styles.rowText, { color: colors.text }]}>{premiumDemo ? "Отключить демо Premium" : "Включить демо Premium"}</Text>
          <Text style={{ color: colors.accent }}>◆</Text>
        </Pressable>
        <Text style={[styles.disclaimer, { color: colors.muted }]}>Демо-переключатель не принимает оплату и не активирует настоящую подписку.</Text>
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
    if (tab === "Поиск") return (
      <View style={styles.page}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Поиск в ленте</Text>
        <TextInput value={query} onChangeText={setQuery} placeholder="Поиск по подписи и тегам" placeholderTextColor={colors.muted} style={[styles.searchInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.panel }]} />
        <Text style={[styles.small, { color: colors.muted }]}>Поиск работает по роликам, которые уже загружены в эту демо-ленту.</Text>
      </View>
    );
    const message = tab === "Входящие"
      ? "Уведомления и личные сообщения появятся после подключения собственного backend. Доступ к личным сообщениям TikTok сторонним приложениям не предоставляется автоматически."
      : "Выбери видео из медиатеки, чтобы посмотреть его в предпросмотре.";
    return <View style={styles.centerPage}><Text style={[styles.sectionTitle, { color: colors.text }]}>{tab}</Text><Text style={[styles.small, { color: colors.muted, textAlign: "center" }]}>{message}</Text></View>;
  };

  const tabs: { name: Tab; icon: string }[] = [
    { name: "Главная", icon: "⌂" }, { name: "Поиск", icon: "⌕" }, { name: "Создать", icon: "+" }, { name: "Входящие", icon: "♡" }, { name: "Профиль", icon: "●" },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.bg }]}>
      <StatusBar barStyle={themeName === "Светлая" ? "dark-content" : "light-content"} />
      <Header />
      <View style={styles.content}>
        {tab === "Главная" ? renderFeed() : tab === "Профиль" ? renderProfile() : tab === "Создать" ? renderCreate() : renderOther()}
      </View>
      <View style={[styles.tabBar, { backgroundColor: colors.panel, borderColor: colors.border }]}>
        {tabs.map(item => (
          <Pressable key={item.name} onPress={() => setTab(item.name)} style={styles.tabItem}>
            <Text style={{ fontSize: item.name === "Создать" ? 27 : 22, color: tab === item.name ? colors.accent : colors.muted, fontWeight: "700" }}>{item.icon}</Text>
            <Text style={{ fontSize: 9, color: tab === item.name ? colors.accent : colors.muted }}>{item.name}</Text>
          </Pressable>
        ))}
      </View>
      {loading ? <View style={styles.loadingPill}><Text style={{ color: "#FFFFFF", fontSize: 10 }}>Загрузка настроек…</Text></View> : null}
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
  postHeader: { paddingHorizontal: 13, paddingTop: 12, paddingBottom: 8 },
  videoFrame: { height: 370, overflow: "hidden" },
  video: { width: "100%", height: "100%" },
  videoOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 14, backgroundColor: "rgba(0,0,0,0.34)" },
  videoOverlayTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  videoOverlayTags: { color: "#E8EDF4", fontSize: 11, marginTop: 4 },
  postMeta: { padding: 13, flexDirection: "row", alignItems: "center" },
  postUser: { fontSize: 13, fontWeight: "800" },
  postCaption: { fontSize: 12, fontWeight: "700", marginBottom: 4 },
  likeButton: { alignItems: "center", minWidth: 65 },
  disclaimer: { fontSize: 10, lineHeight: 15, marginTop: 6 },
  page: { padding: 14, paddingBottom: 22, gap: 13 },
  profileCard: { alignItems: "center", borderWidth: 1, borderRadius: 18, padding: 20 },
  bigAvatar: { width: 74, height: 74, borderRadius: 38, borderWidth: 2, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: "800", marginBottom: 6 },
  primaryButton: { alignSelf: "flex-start", borderRadius: 20, paddingHorizontal: 18, paddingVertical: 11, marginTop: 15 },
  primaryButtonText: { color: "#061018", fontWeight: "900", fontSize: 12 },
  secondaryButton: { alignSelf: "flex-start", padding: 12 },
  section: { borderWidth: 1, borderRadius: 16, padding: 15 },
  rowButton: { minHeight: 46, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 10 },
  rowText: { fontSize: 12, fontWeight: "600" },
  centerPage: { flex: 1, alignItems: "center", justifyContent: "center", padding: 30, gap: 9 },
  searchInput: { borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 12, fontSize: 13 },
  tabBar: { borderTopWidth: 1, flexDirection: "row", paddingTop: 8, paddingBottom: 7 },
  tabItem: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3 },
  loadingPill: { position: "absolute", top: 55, alignSelf: "center", backgroundColor: "#243447", paddingHorizontal: 12, paddingVertical: 7, borderRadius: 14 },
});
