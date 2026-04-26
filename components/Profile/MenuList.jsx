import { View, Text, FlatList, Image, TouchableOpacity, Share } from 'react-native'
import React from 'react'
import { Colors } from './../../constants/Colors'
import { useRouter } from 'expo-router'
import { useAuth } from '@clerk/clerk-expo'

export default function MenuList() {

    const { signOut } = useAuth();
    const router = useRouter();

    const menuList = [
        {
            id: 1,
            name: 'Add Business',
            icon: require('./../../assets/images/add.png'),
            path: '/business/add-business'
        },
        {
            id: 2,
            name: 'My Business',
            icon: require('./../../assets/images/business-and-trade.png'),
            path: '/business/my-business'
        },
        {
            id: 3,
            name: 'Share App',
            icon: require('./../../assets/images/share_1.png'),
            path: 'share'
        },
        {
            id: 4,
            name: 'Logout',
            icon: require('./../../assets/images/logout.png'),
            path: 'logout'
        }
    ]

    const onMenuClick = async (item) => {
        if (item.path === 'logout') {
            await signOut();
            return;
        }

        if (item.path === 'share') {
            try {
                await Share.share({
                    message: "Check out this app by Bhaskar Gupta!"
                });
            } catch (error) {
                console.log("Share error:", error);
            }
            return;
        }

        router.push(item.path);
    }

    return (
        <View style={{ marginTop: 50 }}>
            <FlatList
                data={menuList}
                numColumns={2}
                keyExtractor={(item) => item.id.toString()} // ✅ FIXED
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => onMenuClick(item)}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 10,
                            flex: 1,
                            padding: 10,
                            borderRadius: 15,
                            borderWidth: 1,
                            margin: 10,
                            backgroundColor: '#fff',
                            borderColor: Colors.PRIMARY
                        }}>
                        <Image source={item.icon} style={{ width: 50, height: 50 }} />
                        <Text style={{
                            fontFamily: 'outfit-medium',
                            fontSize: 16,
                            flex: 1
                        }}>
                            {item.name}
                        </Text>
                    </TouchableOpacity>
                )}
            />

            <Text style={{
                fontFamily: 'outfit',
                textAlign: 'center',
                marginTop: 50,
                color: Colors.GRAY
            }}>
                Major Project
            </Text>

            <Text style={{
                fontFamily: 'outfit',
                textAlign: 'center',
                color: Colors.GRAY,
                marginTop: 3
            }}>
                Developed by{' '}
                <Text style={{ textDecorationLine: 'underline' }}>
                    Bhaskar Gupta
                </Text>{' '}
                @ 2026
            </Text>
        </View>
    )
}