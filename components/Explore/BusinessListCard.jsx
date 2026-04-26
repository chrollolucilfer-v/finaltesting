import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '../../constants/Colors'
import { useRouter } from 'expo-router'

export default function BusinessListCard({ business }) {

    const router = useRouter();

    return (
        <TouchableOpacity
            onPress={() => {
                if (business?.id) {
                    router.push('/businessdetail/' + business.id);
                }
            }}
            style={{
                backgroundColor: '#fff',
                borderRadius: 15,
                marginTop: 15
            }}
        >
            <Image
                source={
                    business?.imageUrl
                        ? { uri: business.imageUrl }
                        : require('./../../assets/images/placeholder.png')
                }
                style={{
                    width: '100%',
                    height: 150,
                    borderTopLeftRadius: 15,
                    borderTopRightRadius: 15
                }}
            />

            <View style={{ padding: 10 }}>
                <Text style={{
                    fontFamily: 'outfit-bold',
                    fontSize: 20
                }}>
                    {business?.name || "Business"}
                </Text>

                <Text style={{
                    fontFamily: 'outfit',
                    color: Colors.GRAY
                }}>
                    {business?.address || "No address"}
                </Text>
            </View>
        </TouchableOpacity>
    )
}