7
import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView,
  TouchableOpacity, StyleSheet
} from 'react-native';

export default function App() {
  const [page, setPage] = useState('Beranda');
  const [nama, setNama] = useState('');
  const [keluhan, setKeluhan] = useState('');
  const [cari, setCari] = useState('');
  const [riwayat, setRiwayat] = useState([]);

  const doctors = [
    ['👩🏻‍⚕️', 'dr. Anisa Putri', 'Dokter Umum'],
    ['👨🏻‍⚕️', 'dr. Budi Santoso', 'Dokter Umum'],
    ['👩🏻‍⚕️', 'dr. Maya Lestari', 'Dokter Anak'],
    ['👩🏻‍⚕️', 'dr. Rina Amelia', 'Dokter Kulit'],
  ];

  const products = [
    ['💊', 'Vitamin C', 'Rp25.000'],
    ['😷', 'Masker Medis', 'Rp15.000'],
    ['🌡️', 'Termometer', 'Rp35.000'],
    ['🧴', 'Hand Sanitizer', 'Rp18.000'],
  ];

  const green = '#07866C';

  function simpanKeluhan() {
    if (!keluhan.trim()) {
      alert('Isi keluhan terlebih dahulu');
      return;
    }
    setRiwayat([keluhan, ...riwayat]);
    setKeluhan('');
    alert('Keluhan berhasil disimpan!');
    setPage('Riwayat');
  }

  function menu(title, emoji) {
    return (
      <TouchableOpacity
        style={styles.menu}
        onPress={() => setPage(title)}
      >
        <Text style={{fontSize: 27}}>{emoji}</Text>
        <Text style={styles.small}>{title}</Text>
      </TouchableOpacity>
    );
  }

  function doctor(d) {
    return (
      <View style={styles.card} key={d[1]}>
        <Text style={{fontSize: 30}}>{d[0]}</Text>
        <View style={{flex: 1, marginLeft: 12}}>
          <Text style={styles.bold}>{d[1]}</Text>
          <Text style={styles.gray}>{d[2]}</Text>
          <Text style={{color: green, fontSize: 12}}>
            Profil dokter contoh
          </Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            alert('Fitur booking dokter akan dikembangkan.');
          }}
        >
          <Text style={styles.white}>Pilih</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>♥ SEHATIN</Text>
        <Text style={styles.gray}>Teman Sehat Setiap Hari</Text>
      </View>

      <ScrollView style={styles.content}>
        {page === 'Beranda' && (
          <>
            <View style={styles.banner}>
              <Text style={{color: green, fontWeight:'bold'}}>
                HALO, SAHABAT SEHAT 👋
              </Text>
              <Text style={styles.heading}>
                Sehat dimulai dari sini.
              </Text>
              <Text style={styles.gray}>
                Temukan layanan kesehatan dengan mudah.
              </Text>
              <TouchableOpacity
                style={styles.mainButton}
                onPress={() => setPage('Konsultasi')}
              >
                <Text style={styles.white}>
                  Mulai Konsultasi →
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.heading}>Layanan Kesehatan</Text>
            <View style={styles.grid}>
              {menu('Dokter', '🩺')}
              {menu('Konsultasi', '💬')}
              {menu('Apotek', '💊')}
              {menu('Riwayat', '📋')}
            </View>

            <Text style={styles.heading}>Dokter Pilihan</Text>
            {doctors.slice(0,2).map(doctor)}

            <View style={styles.banner}>
              <Text style={styles.bold}>💚 Tips Sehat</Text>
              <Text style={styles.gray}>
                Minum air putih cukup dan istirahat teratur.
              </Text>
            </View>
          </>
        )}

        {page === 'Dokter' && (
          <>
            <Text style={styles.heading}>Cari Dokter</Text>
            <TextInput
              style={styles.input}
              placeholder="Cari dokter atau spesialisasi..."
              value={cari}
              onChangeText={setCari}
            />
            {doctors.filter(d =>
              (d[1] + d[2]).toLowerCase()
              .includes(cari.toLowerCase())
            ).map(doctor)}
          </>
        )}

        {page === 'Konsultasi' && (
          <>
            <Text style={styles.heading}>Konsultasi Kesehatan</Text>
            <Text style={styles.gray}>
              Ceritakan keluhan kesehatanmu.
            </Text>
            <TextInput
              style={[styles.input, {height:130}]}
              placeholder="Tuliskan keluhanmu di sini..."
              multiline
              value={keluhan}
              onChangeText={setKeluhan}
            />
            <TouchableOpacity
              style={styles.mainButton}
              onPress={simpanKeluhan}
            >
              <Text style={styles.white}>Simpan Keluhan</Text>
            </TouchableOpacity>
            <Text style={styles.gray}>
              Ini hanya pencatatan keluhan, bukan diagnosis dokter.
              Jika mengalami kondisi darurat, segera cari pertolongan medis.
            </Text>
          </>
        )}

        {page === 'Apotek' && (
          <>
            <Text style={styles.heading}>Apotek SEHATIN</Text>
            <Text style={styles.gray}>Katalog produk contoh</Text>
            {products.map((p) => (
              <View style={styles.card} key={p[1]}>
                <Text style={{fontSize:28}}>{p[0]}</Text>
                <View style={{flex:1, marginLeft:12}}>
                  <Text style={styles.bold}>{p[1]}</Text>
                  <Text style={{color:green}}>{p[2]}</Text>
                </View>
                <Text style={styles.gray}>Contoh</Text>
              </View>
            ))}
          </>
        )}

        {page === 'Riwayat' && (
          <>
            <Text style={styles.heading}>Riwayat Kesehatan</Text>
            {riwayat.length === 0
              ? <Text style={styles.gray}>Belum ada riwayat.</Text>
              : riwayat.map((r,i) => (
                <View style={styles.card} key={i}>
                  <Text style={styles.bold}>Keluhan #{i+1}</Text>
                  <Text>{r}</Text>
                </View>
              ))
            }
          </>
        )}

        {page === 'Profil' && (
          <>
            <Text style={styles.heading}>Profil Saya</Text>
            <TextInput
              style={styles.input}
              placeholder="Nama lengkap"
              value={nama}
              onChangeText={setNama}
            />
            <Text style={styles.bold}>
              Nama: {nama || 'Belum diisi'}
            </Text>
          </>
        )}
      </ScrollView>

      <View style={styles.nav}>
        {[
          ['Beranda','⌂'],
          ['Dokter','🩺'],
          ['Konsultasi','♡'],
          ['Apotek','💊'],
          ['Profil','👤']
        ].map(([p,e]) => (
          <TouchableOpacity
            key={p}
            style={styles.navItem}
            onPress={() => setPage(p)}
          >
            <Text style={{fontSize:21}}>{e}</Text>
            <Text style={{
              fontSize:10,
              color:page === p ? green : '#777',
              fontWeight:'bold'
            }}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor:'#F7FBF9'
  },
  header: {
    padding:18,
    backgroundColor:'white'
  },
  logo: {
    fontSize:25,
    fontWeight:'900',
    color:'#07866C'
  },
  gray: {
    color:'#75877F',
    marginTop:5,
    fontSize:13
  },
  content: {
    flex:1,
    padding:16
  },
  banner: {
    backgroundColor:'#E7F6F0',
    padding:19,
    borderRadius:17,
    marginBottom:20
  },
  heading: {
    fontSize:20,
    fontWeight:'bold',
    color:'#194A3B',
    marginBottom:13,
    marginTop:10
  },
  bold: {
    fontWeight:'bold',
    color:'#194A3B'
  },
  grid: {
    flexDirection:'row',
    flexWrap:'wrap',
    justifyContent:'space-between',
    marginBottom:18
  },
  menu: {
    width:'48%',
    backgroundColor:'white',
    padding:17,
    borderRadius:13,
    marginBottom:10,
    alignItems:'center'
  },
  card: {
    backgroundColor:'white',
    padding:14,
    borderRadius:13,
    marginBottom:10,
    flexDirection:'row',
    alignItems:'center'
  },
  button: {
    backgroundColor:'#07866C',
    padding:10,
    borderRadius:9
  },
  mainButton: {
    backgroundColor:'#07866C',
    padding:14,
    borderRadius:11,
    alignItems:'center',
    marginTop:16
  },
  white: {
    color:'white',
    fontWeight:'bold'
  },
  input: {
    backgroundColor:'white',
    borderWidth:1,
    borderColor:'#DCE9E3',
    borderRadius:11,
    padding:14,
    marginVertical:12,
    textAlignVertical:'top'
  },
  nav: {
    flexDirection:'row',
    backgroundColor:'white',
    borderTopWidth:1,
    borderColor:'#E5EEE9',
    paddingVertical:9
  },
  navItem: {
    flex:1,
    alignItems:'center'
  },
  small: {
    fontSize:12,
    marginTop:5,
    color:'#31594C'
  }
});
