import { describe, it } from "node:test"
import assert from "node:assert/strict"

import Product from "../models/product.js"
import productDetailsController from "../controllers/productDetailsController.js"

describe("Teste da contrler de detalhes do produto", () => {
    it("Apenas para ver como funciona o assert", async (t) => {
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

        const resposeMock = {
            json: t.mock.fn()
        }

        await productDetailsController(requestMock, resposeMock)
        console.log(resposeMock.json.mock.calls[0].arguments[0].name)
        console.log("Quantidade de vezes que a findByPk é chamada: ", findByPkMock.mock.callCount())
        assert.equal(findByPkMock.mock.callCount(), 1)
    })
})