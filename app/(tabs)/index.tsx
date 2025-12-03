import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const unidades = [
  {
    id: "1",
    numero: "IÚ1",
    titulo: "A Luta Pelo Direito à Saúde LGBTQIA+",
    descricao: "Histórico e conquistas dos direitos à saúde da comunidade",
    cor: "#FF0080",
  },
  {
    id: "2",
    numero: "IÚ2",
    titulo:
      "Orientação Sexual e Identidade de Gênero na Determinação Social de Saúde Integral LGBTQIA+",
    descricao: "Compreensão dos conceitos fundamentais",
    cor: "#FF8C00",
  },
  {
    id: "3",
    numero: "IÚ3",
    titulo: "Política Nacional de Saúde Integral LGBTQIA+",
    descricao: "Marcos legais e políticas públicas",
    cor: "#FFEE00",
  },
  {
    id: "4",
    numero: "IÚ4",
    titulo: "Plano Operacional da Política Nacional de Saúde Integral LGBTQIA+",
    descricao: "Implementação e ações práticas",
    cor: "#008000",
  },
  {
    id: "5",
    numero: "IÚ5",
    titulo: "Acolhimento e Prática Profissional",
    descricao: "Estratégias para um atendimento humanizado",
    cor: "#0000FF",
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <LinearGradient
          colors={[
            "#FF0080",
            "#FF8C00",
            "#FFEE00",
            "#008000",
            "#0000FF",
            "#4B0082",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientHeader}
        >
          <Text style={styles.headerTitle}># Saúde Plural</Text>
          <Text style={styles.headerSubtitle}>
            Educação em Saúde LGBTQIAPN+
          </Text>
        </LinearGradient>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcomeText}>
          Bem-vindo(a) ao curso de capacitação para profissionais de saúde
        </Text>

        <Text style={styles.sectionTitle}>Unidades de Aprendizagem</Text>

        {unidades.map((unidade) => (
          <TouchableOpacity
            key={unidade.id}
            style={styles.unidadeCard}
            onPress={() => router.push("/introducao")}
          >
            <View
              style={[styles.unidadeNumero, { backgroundColor: unidade.cor }]}
            >
              <Text style={styles.numeroText}>{unidade.numero}</Text>
            </View>

            <View style={styles.unidadeContent}>
              <Text style={styles.unidadeTitulo}>{unidade.titulo}</Text>
              <Text style={styles.unidadeDescricao} numberOfLines={2}>
                {unidade.descricao}
              </Text>

              <View style={styles.unidadeFooter}>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: "60%" }]} />
                  </View>
                  <Text style={styles.progressText}>60% concluído</Text>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#666" />
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Recursos Adicionais */}
        <Text style={styles.sectionTitle}>Recursos Adicionais</Text>

        <View style={styles.recursosGrid}>
          <TouchableOpacity style={styles.recursoCard}>
            <View style={[styles.recursoIcon, { backgroundColor: "#E3F2FD" }]}>
              <Ionicons name="document-text" size={24} color="#2196F3" />
            </View>
            <Text style={styles.recursoTitle}>Materiais</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.recursoCard}>
            <View style={[styles.recursoIcon, { backgroundColor: "#F3E5F5" }]}>
              <Ionicons name="videocam" size={24} color="#9C27B0" />
            </View>
            <Text style={styles.recursoTitle}>Vídeos</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.recursoCard}>
            <View style={[styles.recursoIcon, { backgroundColor: "#E8F5E9" }]}>
              <Ionicons name="chatbubbles" size={24} color="#4CAF50" />
            </View>
            <Text style={styles.recursoTitle}>Fórum</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.recursoCard}>
            <View style={[styles.recursoIcon, { backgroundColor: "#FFF3E0" }]}>
              <Ionicons name="book" size={24} color="#FF9800" />
            </View>
            <Text style={styles.recursoTitle}>Biblioteca</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    height: 180,
  },
  gradientHeader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#FFFFFF",
    marginTop: 10,
    textAlign: "center",
  },
  content: {
    padding: 20,
  },
  welcomeText: {
    fontSize: 18,
    color: "#333333",
    marginBottom: 30,
    textAlign: "center",
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2A9D8F",
    marginBottom: 15,
    marginTop: 10,
  },
  unidadeCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: "#FF0080",
  },
  unidadeNumero: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  numeroText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  unidadeContent: {
    flex: 1,
  },
  unidadeTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 5,
  },
  unidadeDescricao: {
    fontSize: 14,
    color: "#666666",
    marginBottom: 10,
  },
  unidadeFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressContainer: {
    flex: 1,
  },
  progressBar: {
    height: 6,
    backgroundColor: "#E0E0E0",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 5,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
  },
  progressText: {
    fontSize: 12,
    color: "#666666",
  },
  recursosGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
  },
  recursoCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recursoIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  recursoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    textAlign: "center",
  },
});
