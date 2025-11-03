// Products/Product.js
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  RefreshControl,
} from 'react-native';
import {
  Card,
  Button,
  ActivityIndicator,
  MD3LightTheme as DefaultTheme,
} from 'react-native-paper';

const API = 'https://dummyjson.com/products?limit=30';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await fetch(API);
      const json = await res.json();
      setProducts(json.products || []);
    } catch (e) {
      console.warn('Load products failed:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts();
  }, []);

  const renderItem = ({ item }) => {
    const img = item.thumbnail || (item.images && item.images[0]);
    return (
      <Card style={styles.card} mode="elevated">
        <View style={styles.row}>
          <Image
            source={{ uri: img }}
            style={styles.thumb}
            resizeMode="cover"
          />
          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={1}>
              Title: <Text style={styles.titleStrong}>{item.title}</Text>
            </Text>

            <Text style={styles.desc} numberOfLines={3}>
              Description: <Text style={styles.descLight}>{item.description}</Text>
            </Text>

            <Text style={styles.line}>Price: <Text style={styles.bold}>${item.price}</Text></Text>
            <Text style={[styles.line, styles.discount]}>
              Discount: {item.discountPercentage}% off
            </Text>
            <Text style={[styles.line, styles.rating]}>
              Rating: {item.rating}
            </Text>
            <Text style={styles.line}>Stock: {item.stock}</Text>
            <Text style={styles.line}>Brand: {item.brand}</Text>
            <Text style={styles.line}>Category: {item.category}</Text>

            <View style={styles.actions}>
              <Button mode="contained-tonal" style={styles.btn} onPress={() => {}}>
                DETAIL
              </Button>
              <Button mode="contained" style={styles.btn} onPress={() => {}}>
                ADD
              </Button>
              <Button mode="contained-tonal" style={styles.btnDanger} buttonColor="#2E86DE" onPress={() => {}}>
                DELETE
              </Button>
            </View>
          </View>
        </View>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Product list</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 8 },
  header: { fontSize: 22, fontWeight: '700', marginVertical: 8, color: '#3A3A3A' },
  card: { marginVertical: 8, borderRadius: 14 },
  row: { flexDirection: 'row', padding: 12 },
  thumb: { width: 72, height: 72, borderRadius: 8, marginRight: 12, backgroundColor: '#eee' },
  info: { flex: 1 },
  title: { fontSize: 14, marginBottom: 2, color: '#333' },
  titleStrong: { fontWeight: '700' },
  desc: { fontSize: 12, color: '#333' },
  descLight: { color: '#6b6b6b' },
  line: { fontSize: 12, marginTop: 2, color: '#333' },
  discount: { color: '#1E8F2F', fontWeight: '600' },
  rating: { color: '#2c7be5', fontWeight: '600' },
  actions: { flexDirection: 'row', marginTop: 8 },
  btn: { marginRight: 8, borderRadius: 8 },
  btnDanger: { borderRadius: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
