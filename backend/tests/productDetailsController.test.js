import { describe, it } from "node:test"
import assert from "node:assert/strict"

import Product from "../models/product.js"
import productDetailsController from "../controllers/productDetailsController.js"

describe("Teste da controller, productDetailsController, de detalhes do produto", () => {
    it("A função findByPk deve ser chamada apenas uma vez", async (t) => {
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

    it("O produto retornado deve ser o mesmo mock", async (t) => {
        const productFake = {
            id: 129,
            name: "Calça comprida Jeans",
            price: 340
        }

        const findByPkMock = t.mock.method(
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
        assert.equal(productFake.name,productResponse)
    })
})