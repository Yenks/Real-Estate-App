import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';

const listings = [
  {
    id: '1',
    price: '₹8,500',
    size: '850 Sq.Ft.',
    area: '850 SQ.FT',
    location: 'Irumbuliyur, Chennai.',
    date: '03 May',
    image: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    owner: {
      name: 'Sukumaran R',
      type: 'Owner',
      avatar: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    },
  },
  {
    id: '2',
    price: '₹25,000',
    size: '2000 Sq.Ft.',
    area: '1100 SQ.FT',
    location: 'Urapakkam, Chennai.',
    date: '30 Apr',
    image: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    owner: {
      name: 'Sky Properties',
      type: 'Owner',
      avatar: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    },
  },
  {
    id: '3',
    price: '₹37 Lac',
    size: '1500 Sq.Ft.',
    area: '1500 SQ.FT',
    location: 'Tambaram, Chennai.',
    date: '28 Apr',
    image: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    owner: {
      name: 'Hindustan PropMart',
      type: 'Agent',
      avatar: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    },
  },
  {
    id: '4',
    price: '₹1.50 Cr.',
    size: '2400 Sq.Ft.',
    area: '2400 SQ.FT',
    location: 'Pangur, Chennai.',
    date: '25 Apr',
    image: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    owner: {
      name: 'H P Real Estate',
      type: 'Agent',
      avatar: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    },
  },
  {
    id: '5',
    price: '₹18,000',
    size: '950 Sq.Ft.',
    area: '950 SQ.FT',
    location: 'Chromepet, Chennai.',
    date: '20 Apr',
    image: { uri: 'https://images.pexels.com/photos/18649293/pexels-photo-18649293.jpeg' },
    owner: {
      name: 'Ramesh Iyer',
      type: 'Owner',
      avatar: { uri: 'https://www.pexels.com/photo/cyclist-in-lush-green-forest-pathway-in-singapore-33578877/' },
    },
  },
];

const PropertyCard = ({ item }) => (
  <View style={styles.card}>
   <View style={{ borderWidth:1, height:130, borderColor:"#ddd",borderRadius:12, backgroundColor:"white", padding:8 }}>
     <View style={styles.topRow}>
      <Image source={item.image} style={styles.propertyImage} />
      <View style={styles.details}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.size}>{item.size} Residential Plot For Sale</Text>
        <Text style={styles.area}>Area: {item.area}</Text>
        <Text style={styles.location}>{item.location}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </View>
   </View>

    <View style={styles.ownerRow}>
      <Image source={item.owner.avatar} style={styles.ownerAvatar} />
      <View style={{ flex: 1 }}>
        <Text style={styles.ownerName}>{item.owner.name}</Text>
        <Text style={styles.ownerType}>{item.owner.type}</Text>
      </View>
      <TouchableOpacity style={styles.btnOutline}>
        <Text style={styles.btnTextOutline}>Get Callback</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btnFilled}>
        <Text style={styles.btnTextFilled}>Contact</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export default function PropertyList() {
  return (
    <FlatList
      data={listings}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PropertyCard item={item} />}
      contentContainerStyle={{ paddingVertical: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F3F4F5',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
  },
  propertyImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  price: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  size: {
    fontSize: 13,
    color: '#555',
  },
  area: {
    fontSize: 12,
    color: '#777',
  },
  location: {
    fontSize: 13,
    marginTop: 4,
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  ownerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 8,
  },
  ownerName: {
    fontWeight: 'bold',
  },
  ownerType: {
    fontSize: 12,
    color: '#555',
  },
  btnOutline: {
    borderWidth: 1,
    borderColor: '#f60',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginHorizontal: 6,
  },
  btnFilled: {
    backgroundColor: '#f60',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  btnTextOutline: {
    color: '#f60',
    fontWeight: '600',
    fontSize: 12,
  },
  btnTextFilled: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
});
