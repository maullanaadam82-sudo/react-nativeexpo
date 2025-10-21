import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    if (!username || !password) {
      setMessage("Isi semua field!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("https://fastapi-mock-api-tasks.onrender.com/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Register berhasil!");
        setTimeout(() => router.replace("/login"), 1000);
      } else {
        setMessage(data.detail || "Gagal register, coba lagi.");
      }
    } catch {
      setMessage("Terjadi kesalahan, coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("../assets/images/logo.png")} style={styles.logo} />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.infoText}>Silahkan daftar menggunakan akun Anda</Text>

        <Text style={styles.label}>Username</Text>
        <TextInput style={styles.input} placeholder="Masukan username" value={username} onChangeText={setUsername} placeholderTextColor="#888" />

        <Text style={styles.label}>Password</Text>
        <TextInput style={styles.input} placeholder="Masukan password" secureTextEntry value={password} onChangeText={setPassword} placeholderTextColor="#888" />

        <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Daftar</Text>}
        </TouchableOpacity>

        {message ? <Text style={message.includes("berhasil") ? styles.success : styles.error}>{message}</Text> : null}

        <View style={styles.footer}>
          <Text>Sudah punya akun? </Text>
          <TouchableOpacity onPress={() => router.replace("/login")}>
            <Text style={styles.link}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { backgroundColor: "#28a745", alignItems: "center", paddingVertical: 40, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, height: 200 },
  logo: { width: 150, height: 100, resizeMode: "contain", marginTop: 20 },
  formContainer: { padding: 20 },
  infoText: { textAlign: "center", color: "#555", fontSize: 15, marginBottom: 60, marginTop: 100 },
  label: { color: "#000", marginBottom: 6, marginLeft: 28 },
  input: { borderWidth: 1, borderColor: "#000", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 15, backgroundColor: "#F8F8F8", width: "90%", alignSelf: "center" },
  button: { backgroundColor: "#28a745", paddingVertical: 12, borderRadius: 25, alignItems: "center", marginBottom: 20, marginTop: 30, width: "70%", alignSelf: "center" },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
  footer: { flexDirection: "row", justifyContent: "center", marginTop: 100 },
  link: { color: "#28a745", fontWeight: "bold" },
  success: { color: "green", textAlign: "center", marginTop: 10 },
  error: { color: "red", textAlign: "center", marginTop: 10 },
});
