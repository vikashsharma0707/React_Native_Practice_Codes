import React, {useState} from 'react';
import {View, Button, Image, Text} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker'; // ✅ IMPORTANT

const ImageUpload = () => {
  const [image, setImage] = useState(null);

  const selectImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error:', response.errorMessage);
      } else {
        const selectedAsset = response.assets[0];
        setImage(selectedAsset);
      }
    });
  };

  return (
    <View style={{alignItems: 'center', marginTop: 50}}>
      <Button title="Select Image from Gallery" onPress={selectImage} />
      {image && (
        <>
          <Image
            source={{uri: image.uri}}
            style={{width: 200, height: 200, marginTop: 20}}
          />
          <Text style={{marginTop: 10}}>Filename: {image.fileName}</Text>
        </>
      )}
    </View>
  );
};

export default ImageUpload;
