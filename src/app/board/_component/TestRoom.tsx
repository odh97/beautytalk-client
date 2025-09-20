"use client";
import React from "react";
import Col from "@/components/layout/Col";
import Row from "@/components/layout/Row";
import { getMyServerTest } from "@/service/testService";

export default function TestRoom() {
  async function handlePizzaCreate(count: number) {
    const data = await getMyServerTest();
    console.log(data);
  }

  return (
    <Col className="w-full gap-3 bg-red-300 px-3 py-3">
      <Row className="gap-3">
        <button
          className="w-full rounded bg-red-100"
          onClick={() => handlePizzaCreate(100)}
        >
          HTTP TEST
        </button>
      </Row>
    </Col>
  );
}
