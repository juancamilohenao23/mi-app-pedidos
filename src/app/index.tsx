
import { useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/use-theme";

export default function Index() {
  const [cantidad, setCantidad] = useState(1);
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>

      <ThemedText type="title" style={styles.titulo}>
        Mi App de Pedidos
      </ThemedText>

      <ThemedText type="subtitle" style={styles.pedidoTitulo}>
        Haz tu pedido
      </ThemedText>

      <ThemedView
        type="backgroundElement"
        style={styles.card}
      >
        <ThemedText
          style={[styles.nombreProducto, { color: theme.text }]}
        >
          Hamburguesa
        </ThemedText>

        <ThemedText
          style={[styles.precio, { color: theme.textSecondary }]}
        >
          $ 18000 COP
        </ThemedText>

        <View style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(Math.max(0, cantidad - 1))}
          >
            <ThemedText style={styles.textoBoton}>
              -
            </ThemedText>
          </TouchableOpacity>

          <ThemedText style={styles.cantidadTexto}>
            {cantidad}
          </ThemedText>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <ThemedText style={styles.textoBoton}>
              +
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      <ThemedView
        style={[
          styles.resumenCard,
          { borderColor: theme.text },
        ]}
      >
        <ThemedText type="subtitle" style={styles.resumenTitulo}>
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
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  pedidoTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  card: {
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000000",
    elevation: 3,
  },

  nombreProducto: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
  },

  precio: {
    fontSize: 16,
    marginBottom: 15,
  },

  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  boton: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },

  textoBoton: {
    color: "#FFFFFF",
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

  resumenCard: {
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    width: "100%",
    borderWidth: 1,
    borderStyle: "dashed",
  },

  resumenTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  resumenTexto: {
    fontSize: 16,
    marginBottom: 5,
  },
});
