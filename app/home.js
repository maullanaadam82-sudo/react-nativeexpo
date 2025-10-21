import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require("../assets/images/logo.png")} style={styles.logo} />
      </View>

      {/* Konten */}
      <View style={styles.content}>
        <Text style={styles.welcome}>Selamat datang, Nama!</Text>
        <Text style={styles.quote}>“Waktu adalah uang, Selamat bekerja”</Text>

        {/* Tombol Absensi */}
        <TouchableOpacity style={[styles.button, { borderColor: "#28a745" }]}>
          <View style={styles.row}>
            <Image source={require("../assets/images/masuk.png")} style={[styles.icon, { tintColor: "#28a745" }]} />
            <Text style={styles.buttonText}>Absensi Masuk</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { borderColor: "#d9534f" }]}>
          <View style={styles.row}>
            <Image source={require("../assets/images/keluar.png")} style={[styles.icon, { tintColor: "#d9534f" }]} />
            <Text style={styles.buttonText}>Absensi Keluar</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { borderColor: "#28a745" }]}>
          <View style={styles.row}>
            <Image source={require("../assets/images/makan.png")} style={[styles.icon, { tintColor: "#28a745" }]} />
            <Text style={styles.buttonText}>Mulai Istirahat</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { borderColor: "#d9534f" }]}>
          <View style={styles.row}>
            <Image source={require("../assets/images/selesai.png")} style={[styles.icon, { tintColor: "#d9534f" }]} />
            <Text style={styles.buttonText}>Selesai Istirahat</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },

  header: {
    backgroundColor: "#28a745",
    alignItems: "center",
    paddingVertical: 40,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    height: 200,
  },
  logo: { width: 150, height: 100, resizeMode: "contain", marginTop: 20 },

  content: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },

  welcome: { fontSize: 20, fontWeight: "bold", marginBottom: 6, marginTop: 20, textAlign: "center" },
  quote: { fontStyle: "italic", color: "#666", marginBottom: 40, textAlign: "center" },

  button: {
    width: "90%",
    borderWidth: 1.5,
    borderRadius: 25,
    paddingVertical: 12,
    marginVertical: 10,
    alignItems: "center",
    backgroundColor: "#F8F8F8",
  },
  buttonText: { fontSize: 16, fontWeight: "600", color: "#333" },

  row: { flexDirection: "row", alignItems: "center", gap: 10 },

  icon: { width: 24, height: 24 },
});
