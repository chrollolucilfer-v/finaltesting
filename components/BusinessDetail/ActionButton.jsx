import { View, Text, FlatList, Image, TouchableOpacity, Linking, Share } from 'react-native'
import React from 'react'

export default function ActionButton({ business }) {

    const actionButtonMenu = [
        {
            id: 1,
            name: 'Call',
            icon: require('./../../assets/images/call.png'),
            url: business?.contact ? 'tel:' + business.contact : null
        },
        {
            id: 2,
            name: 'Location',
            icon: require('./../../assets/images/pin.png'),
            url: business?.address
                ? 'https://www.google.com/maps/search/?api=1&query=' + business.address
                : null
        },
        {
            id: 3,
            name: 'Web',
            icon: require('./../../assets/images/web.png'),
            url: business?.website || null
        },
        {
            id: 4,
            name: 'Share',
            icon: require('./../../assets/images/share.png'),
            url: null
        },
    ];

    const OnPressHandle = async (item) => {

        if (item.name === 'Share') {
            try {
                await Share.share({
                    message:
                        (business?.name || "Business") +
                        "\nAddress: " + (business?.address || "N/A") +
                        "\nFind more details on Business Directory App By Bhaskar Gupta"
                });
            } catch (error) {
                console.log("Share error:", error);
            }
            return;
        }

        if (!item.url) return;

        try {
            const supported = await Linking.canOpenURL(item.url);
            if (supported) {
                await Linking.openURL(item.url);
            } else {
                console.log("Cannot open URL:", item.url);
            }
        } catch (error) {
            console.log("Linking error:", error);
        }
    };

    return (
        <View style={{
            backgroundColor: '#fff',
            padding: 20,
            marginTop: -30
        }}>
            <FlatList
                data={actionButtonMenu}
                horizontal
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ width: '100%', justifyContent: 'space-between' }}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => OnPressHandle(item)}>
                        <Image
                            source={item.icon}
                            style={{ width: 50, height: 50 }}
                        />
                        <Text style={{
                            fontFamily: 'outfit-medium',
                            textAlign: 'center',
                            marginTop: 3
                        }}>
                            {item.name}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}