
import React, { useState } from 'react';
import { View, FlatList, Image, StyleSheet } from 'react-native';
import { Text, Card, Button, TextInput, ActivityIndicator } from 'react-native-paper';

const SEARCH_API = (q) => `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}&limit=30`;

export default function Product_Search() {
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [touched, setTouched] = useState(false);

  const onSearch = async () => {
    setTouched(true);
    setLoading(true);
    try {
      const res = await fetch(SEARCH_API(q.trim()))
      const json = await res.json();
      setResults(json.products || []);
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }) => {
    const img = item.thumbnail || (item.images && item.images[0]);
    return (
      <Card style={styles.card} mode="elevated">
        <View style={styles.row}>
          <Image source={{ uri: img }} style={styles.thumb} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
            <Text style={styles.meta}>Price: ${item.price}  ·  Rating: {item.rating}  ·  Stock: {item.stock}</Text>
            <View style={{ flexDirection: 'row', marginTop: 6 }}>
              <Button mode="contained-tonal" style={{ marginRight: 8 }}>DETAIL</Button>
              <Button mode="contained">ADD</Button>
            </View>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={styles.header}>Search products</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <TextInput style={{ flex: 1 }} mode="outlined" placeholder="Enter keyword..." value={q} onChangeText={setQ} />
        <Button mode="contained" onPress={onSearch}>Search</Button>
      </View>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8 }}>Searching...</Text>
        </View>
      )}

      {!loading && touched && results.length === 0 && (
        <Text>No results</Text>
      )}

      <FlatList
        data={results}
        keyExtractor={(it) => String(it.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  card: { marginBottom: 10, borderRadius: 12 },
  row: { flexDirection: 'row', padding: 12 },
  thumb: { width: 72, height: 72, borderRadius: 8, marginRight: 12, backgroundColor: '#eee' },
  title: { fontSize: 16, fontWeight: '700', color: '#333' },
  desc: { fontSize: 12, color: '#555', marginTop: 2 },
  meta: { fontSize: 12, color: '#333', marginTop: 4 },
  center: { alignItems: 'center', justifyContent: 'center', paddingVertical: 12 },
});