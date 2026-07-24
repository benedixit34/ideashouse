import React from "react";

const ListItem = ({ item }: any) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 5,
      }}
    >
      <img
        src="/img/checkmark.png"
        alt="Check Icon"
        style={{ width: 20, height: 20 }}
      />{" "}
      <span>{item}</span>
    </div>
  );
};

export default ListItem;
