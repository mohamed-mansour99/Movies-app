import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'

const TabIcon = ({icon, color, name, focused}: {icon: any, color: string, name: string, focused: boolean}) => {
    return (
        <>
        {focused ?
        <ImageBackground
        source={images.highlight}
        className=' flex flex-row flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden'
        >
        <Image source={icon}  tintColor={color} className='size-5'/>
        <Text className='text-secondary text-base font-semibold ml-2'>{name}</Text>
        </ImageBackground>  :
        <View className='size-full justify-center items-center mt-4 rounded-full '>
            <Image source={icon}  tintColor={'#A8B5DB'} className='size-5'/>
        </View>
         }
       
        </>
    )
}
 
export default function _layout() {
  return (
    <Tabs
    screenOptions={{
        tabBarShowLabel:false,
        tabBarItemStyle:{
           width:'100%',
           height:"100%",
           justifyContent:'center',
           alignItems:'center',
        },
        tabBarStyle:{
            backgroundColor:'#0f0D23',
            borderRadius:50,
            marginHorizontal:20,
            marginBottom:36,
            height:52,
            position:'absolute',
            overflow:'hidden',
            borderWidth:1,
            borderColor:'0f0D23',
        }
        
     }}
    >
    <Tabs.Screen
    name='index'
    options={{
        title :'Home',
        headerShown :false,
        tabBarIcon:({focused}) =>(
           <TabIcon icon={icons.home} color="#151312" name="Home" focused={focused}/>
        )
    }}
    />
    <Tabs.Screen
    name='search'
    options={{
        title :'Search',
        headerShown :false,
        tabBarIcon:({focused}) =>(
           <TabIcon icon={icons.search} color="#151312" name="Search" focused={focused}/>
        )
    }}
    />
     <Tabs.Screen
    name='saved'
    options={{
        title :'Saved',
        headerShown :false,
        tabBarIcon:({focused}) =>(
           <TabIcon icon={icons.save} color="#151312" name="Saved" focused={focused}/>
        )
    }}
    />
     <Tabs.Screen
    name='profile'
    options={{
        title :'Profile',
        headerShown :false,
        tabBarIcon:({focused}) =>(
           <TabIcon icon={icons.person} color="#151312" name="Profile" focused={focused}/>
        )
    }}
    />
    
   </Tabs>
   )
}