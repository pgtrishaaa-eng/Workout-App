import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function WorkoutCard({ workout, onPress }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: workout.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.subText}>{workout.duration} • {workout.calories} cal</Text>
      </View>

      <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
        <Text style={styles.heart}>{isFavorite ? '❤️' : '🤍'}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  subText: {
    color: 'gray',
    marginTop: 3,
  },
  heart: {
    fontSize: 20,
  },
});