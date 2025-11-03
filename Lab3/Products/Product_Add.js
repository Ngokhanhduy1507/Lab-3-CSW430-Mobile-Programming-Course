
import React, { useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  ActivityIndicator,
  HelperText,
  Snackbar,
} from 'react-native-paper';

 const ADD_API = 'https://dummyjson.com/products/add';
// const ADD_API = 'https://httpbin.org/post';
export default function Product_Add() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    discountPercentage: '',
    rating: '',
    stock: '',
    brand: '',
    category: '',
    thumbnail: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [visible, setVisible] = useState(false);

  const onChange = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const hasError = (k) => {
    if (['title', 'price', 'stock'].includes(k)) return !String(form[k]).trim();
    return false;
  };

  const handleSubmit = async () => {
    if (!form.title || !form.price || !form.stock) {
      setVisible(true);
      return;
    }

   
    const beforeLog = {
      id: undefined,
      title: form.title,
      price: String(form.price),
      discountPercentage: String(form.discountPercentage || ''),
      stock: String(form.stock || ''),
      rating: String(form.rating || ''),
      images: '',
      description: form.description || '',
      brand: form.brand || '',
      category: form.category || '',
      thumbnail: form.thumbnail || '',
    };
    console.log(beforeLog);

    setSubmitting(true);
    setResult(null);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        discountPercentage: form.discountPercentage
          ? Number(form.discountPercentage)
          : undefined,
        rating: form.rating ? Number(form.rating) : undefined,
        stock: Number(form.stock),
      };

      console.log('[Q2] SUBMIT PAYLOAD', payload);

      const res = await fetch(ADD_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();


      // const res = await fetch(ADD_API, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload),
      // });
      // const json = await res.json();
      // // httpbin trả payload bạn gửi ở field `json`
      // setResult(json.json || json);


      
      // ✅ Log sau khi server trả về ID
      const afterLog = {
        id: json?.id,
        title: form.title,
        price: String(form.price),
        discountPercentage: String(form.discountPercentage || ''),
        stock: String(form.stock || ''),
        rating: String(form.rating || ''),
        images: '',
        description: form.description || '',
        brand: form.brand || '',
        category: form.category || '',
        thumbnail: form.thumbnail || '',
      };
      console.log(afterLog);

      setResult(json);
    } catch (e) {
      setResult({ error: String(e) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.header}>Add a Product</Text>

      <Card mode="elevated" style={{ marginBottom: 16 }}>
        <Card.Content>
          <TextInput
            label="Title *"
            value={form.title}
            onChangeText={(t) => onChange('title', t)}
            style={styles.input}
          />
          <HelperText type="error" visible={hasError('title')}>
            Title is required
          </HelperText>

          <TextInput
            label="Description"
            value={form.description}
            onChangeText={(t) => onChange('description', t)}
            style={styles.input}
            multiline
          />

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TextInput
              label="Price *"
              value={String(form.price)}
              onChangeText={(t) => onChange('price', t)}
              keyboardType="numeric"
              style={[styles.input, { flex: 1 }]}
            />
            <TextInput
              label="Discount %"
              value={String(form.discountPercentage)}
              onChangeText={(t) => onChange('discountPercentage', t)}
              keyboardType="numeric"
              style={[styles.input, { flex: 1 }]}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TextInput
              label="Rating"
              value={String(form.rating)}
              onChangeText={(t) => onChange('rating', t)}
              keyboardType="numeric"
              style={[styles.input, { flex: 1 }]}
            />
            <TextInput
              label="Stock *"
              value={String(form.stock)}
              onChangeText={(t) => onChange('stock', t)}
              keyboardType="numeric"
              style={[styles.input, { flex: 1 }]}
            />
          </View>

          <TextInput
            label="Brand"
            value={form.brand}
            onChangeText={(t) => onChange('brand', t)}
            style={styles.input}
          />
          <TextInput
            label="Category"
            value={form.category}
            onChangeText={(t) => onChange('category', t)}
            style={styles.input}
          />
          <TextInput
            label="Thumbnail URL"
            value={form.thumbnail}
            onChangeText={(t) => onChange('thumbnail', t)}
            style={styles.input}
          />

          <Button
            mode="contained"
            onPress={handleSubmit}
            disabled={submitting}
            style={{ marginTop: 8 }}
          >
            {submitting ? 'Submitting...' : 'Submit'}
          </Button>
        </Card.Content>
      </Card>

      {submitting && (
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8 }}>Sending...</Text>
        </View>
      )}

      {result && (
        <Card>
          <Card.Title title="Server Response" />
          <Card.Content>
            <Text selectable>{JSON.stringify(result, null, 2)}</Text>
          </Card.Content>
        </Card>
      )}

      <Snackbar visible={visible} onDismiss={() => setVisible(false)} duration={2000}>
        Please fill required fields (Title, Price, Stock)
      </Snackbar>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  input: { marginBottom: 8 },
  center: { alignItems: 'center', justifyContent: 'center', paddingVertical: 12 },
});












