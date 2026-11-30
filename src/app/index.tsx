import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

export default function Index() {
  const [cantidad, setCantidad] = useState(1);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.titulo}>
        Mi App de Pedidos
      </ThemedText>

      <ThemedText style={styles.pedidoTitulo}>
        Haz tu pedido
      </ThemedText>

      <ThemedView style={styles.card}>
        <ThemedText style={styles.nombreProducto}>
          Hamburguesa
        </ThemedText>

        <ThemedText style={styles.precio}>
          $ 18000 COP
        </ThemedText>

        <ThemedView style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(Math.max(0, cantidad - 1))}
          >
            <ThemedText style={styles.textoBoton}>-</ThemedText>
          </TouchableOpacity>

          <ThemedText style={styles.cantidadTexto}>
            {cantidad}
          </ThemedText>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <ThemedText style={styles.textoBoton}>+</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>

      {/* Resumen del pedido - Paso 2.3 */}
      <ThemedView style={styles.resumenCard}>
        <ThemedText style={styles.resumenTitulo}>
          Resumen del Pedido
        </ThemedText>

        <ThemedText style={styles.resumenTexto}>
          Cantidad total: {cantidad}
        </ThemedText>

        <ThemedText style={styles.resumenTexto}>
          Total a pagar: $ {cantidad * 18000} COP
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#21083D",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#FFFFFF",
  },

  pedidoTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#FFFFFF",
  },

card: {
  backgroundColor: "#fff",
  padding: 20,
  borderRadius: 10,
  width: "100%",
  alignItems: "center",
  shadowColor: "#000",
  shadowOpacity: 0.1,
  elevation: 3,
  borderWidth: 2,
  borderColor: "#000000",
},
  nombreProducto: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
    color: "#21083D",
  },

  precio: {
    fontSize: 16,
    color: "#666",
    marginBottom: 15,
  },

  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  boton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },

  textoBoton: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

cantidadTexto: {
  fontSize: 18,
  fontWeight: "bold",
  marginHorizontal: 10,
  color: "#FFFFFF",
  backgroundColor: "#000000",
  paddingHorizontal: 12,
  paddingVertical: 5,
  borderRadius: 5,
},
  // Estilos del resumen - Paso 2.3
  resumenCard: {
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    width: "100%",
    borderWidth: 1,
    borderColor: "#FFFFFF",
    borderStyle: "dashed",
  },

  resumenTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#FFFFFF",
  },

  resumenTexto: {
    fontSize: 16,
    marginBottom: 5,
    color: "#FFFFFF",
  },
});