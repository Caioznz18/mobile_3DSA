import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
    },
    contentContainer: {
        backgroundColor: "#f4f4f5",
    },
    headerArea: {
        backgroundColor: "#10b981",
        paddingBottom: 28,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        alignItems: "center",
        overflow: "hidden",
    },
    headerImage: {
        width: "100%",
        height: 180,
        marginBottom: 20,
    },
    contentTitle: {
        color: "#ffffff",
        fontSize: 28,
        fontWeight: "900",
        lineHeight: 34,
        textAlign: "center",
        paddingHorizontal: 24,
    },
    contentSubtitle: {
        color: "#ffffffeb",
        fontSize: 14,
        lineHeight: 23,
        marginTop: 10,
        textAlign: "center",
        paddingHorizontal: 24,
    },
    scrollContent: {
        paddingBottom: 5,
    },
    infoCard: {
        backgroundColor: "#ffffff",
        borderRadius: 26,
        padding: 20,
        marginBottom: 16,
        marginTop: 16,
    },
    infoLabel: {
        color: "#059669",
        fontSize: 20,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 10,
    },
    infoText: {
        color: "#52525b",
        fontSize: 14,
        lineHeight: 23,
    },
    projetoCard: {
        backgroundColor: "#ffffff",
        borderRadius: 26,
        padding: 20,
        marginBottom: 14,
    },
    projetoHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    projetoName: {
        color: "#18181b",
        fontSize: 20,
        fontWeight: "900",
    },
    projetoIconBox: {
        width: 42,
        height: 42,
        borderRadius: 16,
        backgroundColor: "#d1fae5",
        alignItems: "center",
        justifyContent: "center",
    },
    projetoIcon: {
        fontSize: 18,
    },
    projetoDescription: {
        color: "#52525b",
        fontSize: 14,
        lineHeight: 23,
    },
    finalCard: {
        backgroundColor: "#10b981",
        borderTopLeftRadius: 26,
        borderTopRightRadius: 26,
        padding: 22,
        marginTop: 4,
    },
    finalLabel: {
        color: "rgba(255,255,255,0.85)",
        fontSize: 12,
        fontWeight: "800",
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 18,
    },
    finalText: {
        color: "#ffffff",
        fontSize: 14,
        lineHeight: 23,
    },
});