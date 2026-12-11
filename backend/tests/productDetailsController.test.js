import { describe, it } from "node:test"
import assert from "node:assert/strict"

import Product from "../models/product.js"
import productDetailsController from "../controllers/productDetailsController.js"

describe("Teste da controller, productDetailsController, de detalhes do produto", () => {
    it("Deve executar findByPk apenas uma vez", async (t) => {
        const productFake = {
            id: 1,
            name: "Tênis Nike",
            price: 1200
        }

        const findByPkMock = t.mock.method(
            Product,
            'findByPk',
            async () => productFake
        )

        const requestMock = {
            params: {
                id: 1
            }
        }

        const responseMock = {
            json: t.mock.fn()
        }

        await productDetailsController(requestMock, responseMock)

        assert.equal(findByPkMock.mock.callCount(), 1)
    })

    it("Deve retornar o mesmo produto mock", async (t) => {
        const productFake = {
            id: 129,
            name: "Calça comprida Jeans",
            price: 340
        }

        t.mock.method(
            Product,
            'findByPk',
            async () => productFake
        )

        const requestMock = {
            params: {
                id: 129
            }
        }

        const responseMock = {
            json: t.mock.fn()
        }

        await productDetailsController(requestMock, responseMock)
        const productResponse = responseMock.json.mock.calls[0].arguments[0]
        assert.equal(productFake,productResponse)
    })
})