import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

interface SudokuBoardProps {
  board: number[][];
  selected: { row: number; col: number } | null;
  onSelect: (row: number, col: number) => void;
  onChange: (row: number, col: number, value: number) => void;
}

const SudokuBoard: React.FC<SudokuBoardProps> = ({ board, selected, onSelect, onChange }) => {
  const selectedValue =
    selected && board[selected.row][selected.col] !== 0
      ? board[selected.row][selected.col]
      : null;

  return (
    <View style={styles.container}>
      {board.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((value, colIndex) => {
            const isSelected =
              selected?.row === rowIndex && selected?.col === colIndex;
              const isSameRow = selected?.row === rowIndex;
              const isSameCol = selected?.col === colIndex;
              const isSameNumber =
              selectedValue !== null && value === selectedValue;
              
              const isBorderBoldRow = rowIndex % 3 === 0;
              const isBorderBoldCol = colIndex % 3 === 0;
            return (
              <TouchableOpacity
                key={colIndex}
                style={[
                  styles.cell,
                  isBorderBoldCol && styles.boldLeft,
                  isBorderBoldRow && styles.boldTop,
                  isSelected && styles.selectedCell,
                  isSameRow || isSameCol ? styles.highlightLine : null,
                  isSameNumber ? styles.highlightNumber : null,
                  isSelected ? styles.selectedCell : null,
                ]}
                onPress={() => {
                  onSelect(rowIndex, colIndex);
                  onChange(rowIndex, colIndex, value);
                }}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.cellText,
                    value === 0 ? styles.placeholderText : null,
                  ]}
                >
                  {value !== 0 ? value : ""}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
};

export default SudokuBoard;

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    borderWidth: 3,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    marginVertical: 20,
  },
  row: {
    flexDirection: "row",
  },
  cell: {
    width: 38,
    height: 38,
    borderWidth: 0.5,
    borderColor: "#aaa",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  cellText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#222",
  },
  selectedCell: {
    backgroundColor: "#ffcc0041",
    borderColor: "#ffcc00",
    borderWidth: 2,
  },
  highlightLine: {
    backgroundColor: "#fcf2cc", // resalta fila y columna
  },
  highlightNumber: {
    backgroundColor: "#fcf2cc", // resalta número
  },
  placeholderText: {
    color: "#aaa",
  },
  boldTop: {
    borderTopWidth: 2,
    borderTopColor: "#ccc",
  },
  boldLeft: {
    borderLeftWidth: 2,
    borderLeftColor: "#ccc",
  },
});
