import { Redirect } from "expo-router";

export default function RootIndex() {
    // Memaksa halaman utama langsung masuk ke grup tab navbar bawah
    return <Redirect href="/(tabs)" />;
}
