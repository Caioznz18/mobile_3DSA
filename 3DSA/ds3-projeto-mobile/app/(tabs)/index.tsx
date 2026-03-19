import React from "react";
import { View, Text, Image, ScrollView } from 'react-native';

import { styles } from "../../utils/global";

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.contentContainer}>
        <View style={styles.headerArea}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop" }}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <Text style={styles.contentTitle}>Projeto</Text>
          <Text style={styles.contentSubtitle}>
            Descrição do Projeto
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Sobre o projeto</Text>
          <Text style={styles.infoText}>
            Este aplicativo apresenta informações de maneira clara e visual, ideal para ajudar estudantes do ensino médio a conhecerem e se prepararem para o mercado de tecnologia.
          </Text>
        </View>

        <View style={styles.projetoCard}>
          <View style={styles.projetoHeader}>
            <Text style={styles.projetoName}>Equipe</Text>
            <View style={styles.projetoIconBox}>
              <Text style={styles.projetoIcon}>💻</Text>
            </View>
          </View>

          <View style={styles.projetoCard}>
            <Text style={styles.projetoDescription}>Integrante 01</Text>
          </View>

          <View style={styles.projetoCard}>
            <Text style={styles.projetoDescription}>Integrante 02</Text>
          </View>

          <View style={styles.projetoCard}>
            <Text style={styles.projetoDescription}>Integrante 03</Text>
          </View>

          <View style={styles.projetoCard}>
            <Text style={styles.projetoDescription}>Integrante 04</Text>
          </View>

        </View>

        <View style={styles.finalCard}>
          <Text style={styles.finalLabel}>Mensagem final</Text>
          <Text style={styles.finalText}>
            O mundo da tecnologia é vasto e cheio de oportunidades. Explore, estude e construa a base para uma carreira de sucesso!
          </Text>
        </View>
      </View >
    </ScrollView>
  );
}
