import React, {Component} from "react";
import { View, Text, Image } from "react-native";

class App extends Component {
    render() {

        let nome = 'android';


        return (
            <View>
                <Text style={{color: 'blue', fontSize: 20 }} >Desenvolvimento Android</Text>
                <Text style={{fontSize: 20}} >{nome}</Text>


                <Android  lagura={200} altura={200} nome="Handson"/>
            
            
                
            </View>


        );
    }



}
class Android extends Component {
    render() {

        let img = 'http://tecnoradar360.com.br/wp-content/uploads/2024/09/295503236_391903559733160_1110222035409827245_n.png';

        return (
            <View>

                <Image
                    source={{uri: img}}
                    style={{width: this.props.lagura,  height: this.props.altura}}
                />
                <Text>
                    {this.props.nome}
                </Text>


            </View>
            
        );
    }
}


export default App;