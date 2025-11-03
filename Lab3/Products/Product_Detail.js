
import React, { useState } from 'react';
import { View, Image, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, TextInput, ActivityIndicator } from 'react-native-paper';

const BY_ID = (id) => `https://dummyjson.com/products/${id}`;

export default function Product_Detail() {
  const [idText, setIdText] = useState('');
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  const fetchById = async () => {
    const id = Number(idText);
    if (!id || id <= 0) {
      setError('Please enter a valid numeric ID');
      setProduct(null);
      return;
    }
    setError('');
    setLoading(true);
    setProduct(null);
    try {
      const res = await fetch(BY_ID(id));
      const json = await res.json();
      if (json && json.id) setProduct(json); else setError('Not found');
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.header}>Detail</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <TextInput style={{ flex: 1 }} mode="outlined" placeholder="Enter product ID..." value={idText} onChangeText={setIdText} keyboardType="numeric" />
        <Button mode="contained" onPress={fetchById}>Get</Button>
      </View>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8 }}>Loading...</Text>
        </View>
      )}

      {error ? <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text> : null}

      {product && (
        <Card>
          <Card.Title title={product.title} subtitle={`Brand: ${product.brand} · Category: ${product.category}`} />
          <Card.Content>
            <Image source={{ uri: product.thumbnail || (product.images && product.images[0]) }} style={styles.hero} />
            <Text style={{ marginTop: 8 }}>{product.description}</Text>
            <Text style={{ marginTop: 6 }}>Price: ${product.price}  ·  Discount: {product.discountPercentage}%</Text>
            <Text style={{ marginTop: 2 }}>Rating: {product.rating}  ·  Stock: {product.stock}</Text>
          </Card.Content>
          <Card.Actions>
            <Button mode="contained-tonal" onPress={()=>{}}>EDIT</Button>
            <Button mode="contained" style={{ marginLeft: 8 }} onPress={()=>{}}>SAVE</Button>
            <Button mode="contained-tonal" style={{ marginLeft: 8 }} onPress={()=>{}}>CANCEL</Button>
          </Card.Actions>
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  hero: { width: '100%', height: 180, borderRadius: 12, backgroundColor: '#eee' },
  center: { alignItems: 'center', justifyContent: 'center', paddingVertical: 12 },
});