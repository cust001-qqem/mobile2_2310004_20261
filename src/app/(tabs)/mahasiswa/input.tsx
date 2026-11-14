import { useMahasiswa } from "@/context/MahasiswaContext";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function InputMahasiswaScreen() {
  const { tambahMahasiswa } = useMahasiswa();

  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [prodi, setProdi] = useState("");
  const [status, setStatus] = useState<"Aktif" | "Cuti">("Aktif"); // TANTANGAN 2

  const handleSimpan = () => {
    if (!nim.trim() || !nama.trim()) {
      Alert.alert("Validasi Gagal", "NIM dan Nama Lengkap mahasiswa wajib diisi!");
      return;
    }

    const berhasil = tambahMahasiswa({
      nim: nim.trim(),
      nama: nama.trim(),
      prodi: prodi.trim() || "Teknik Informatika",
      status: status,
    });

    // Jika NIM duplikat, Alert "Gagal" sudah ditampilkan oleh Context
    if (!berhasil) return;

    Alert.alert(
      "Sukses Tersimpan! 🎉",
      `Mahasiswa baru atas nama ${nama} (${nim}) telah terdaftar di database lokal.`
    );

    setNim("");
    setNama("");
    setProdi("");
    setStatus("Aktif");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Formulir Pendaftaran Mahasiswa</Text>
      <Text style={styles.subtitle}>
        Data yang diinputkan di sini akan langsung tampil otomatis di tab Data dan Report!
      </Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Nomor Induk Mahasiswa (NIM)</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: 230101006"
          placeholderTextColor="#94a3b8"
          value={nim}
          onChangeText={setNim}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Nama Lengkap Mahasiswa</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Muhammad Rizki"
          placeholderTextColor="#94a3b8"
          value={nama}
          onChangeText={setNama}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Program Studi</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Teknik Informatika / Sistem Informasi"
          placeholderTextColor="#94a3b8"
          value={prodi}
          onChangeText={setProdi}
        />
      </View>

      {/* TANTANGAN 2: Pilihan Status */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Status Mahasiswa</Text>
        <View style={styles.radioRow}>
          {(["Aktif", "Cuti"] as const).map((opsi) => (
            <TouchableOpacity
              key={opsi}
              style={[styles.radioBtn, status === opsi && styles.radioBtnActive]}
              onPress={() => setStatus(opsi)}
              activeOpacity={0.8}
            >
              <View style={[styles.radioDot, status === opsi && styles.radioDotActive]} />
              <Text style={[styles.radioText, status === opsi && styles.radioTextActive]}>
                {opsi}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSimpan} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Simpan Data Mahasiswa</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  content: { padding: 18 },
  title: { fontSize: 16, fontWeight: "bold", color: "#0f172a" },
  subtitle: { fontSize: 12, color: "#64748b", marginTop: 4, marginBottom: 18 },
  formGroup: { marginBottom: 14 },
  label: { fontSize: 12.5, fontWeight: "600", color: "#334155", marginBottom: 6 },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: "#0f172a",
  },
  radioRow: { flexDirection: "row", gap: 10 },
  radioBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  radioBtnActive: { borderColor: "#072deb", backgroundColor: "#eff6ff" },
  radioDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#94a3b8",
    marginRight: 8,
  },
  radioDotActive: { borderColor: "#072deb", backgroundColor: "#072deb" },
  radioText: { fontSize: 13, color: "#64748b", fontWeight: "600" },
  radioTextActive: { color: "#072deb" },
  button: {
    backgroundColor: "#072deb",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#ffffff", fontSize: 13.5, fontWeight: "bold" },
});