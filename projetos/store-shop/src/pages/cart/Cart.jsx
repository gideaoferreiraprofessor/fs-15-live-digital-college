import { ChevronRight, Minus, Plus, Trash, ArrowRight } from "@primeicons/react";
import { Breadcrumb } from "@primereact/ui/breadcrumb";
import { useMemo } from "react";
import { useOutletContext } from "react-router";

function Cart() {
  const shipping = 20
  const { productsCart, addProductToCart, removeProductToCart, deleteProductToCart } = useOutletContext()

  const { total, amount } = useMemo(() => {

    let sum = 0
    productsCart.forEach((item) => {
      sum = sum + (item.product.price * item.total)
    })

    const amount = sum > 0 ? new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(sum - shipping) : 0

    const total = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(sum)

    return { amount, total }
  }, [productsCart])


  return (
    <>
      <div>
        <Breadcrumb.Root>
          <Breadcrumb.List>
            <Breadcrumb.Item>Home</Breadcrumb.Item>
            <Breadcrumb.Separator>
              <ChevronRight />
            </Breadcrumb.Separator>
            <Breadcrumb.Item>Carrinho</Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
      </div>
      <h3 className='text-4xl mb-6'>
        SEU CARRINHO
      </h3>
      <section className="flex gap-4 items-start">
        <div className="w-7/12 border border-gray-200 rounded-2xl p-4">
          {
            productsCart.length > 0 ? productsCart.map((item, index) => (
              <>
                <div className="flex gap-4" key={index}>
                  <div className="bg-amber-300 w-3/12">
                    <img
                      src={`http://localhost:8001/assets/products-images/${item.product.image}`}
                      alt={item.product.name}
                    />
                  </div>
                  <div className="w-6/12 flex flex-col justify-between">
                    <div>
                      <p className="text-lg! font-bold! text-black!">Camisa Casual Manga Comprida</p>
                      <p className="text-black!">Tamanho: <span className="text-gray-500">M</span></p>
                      <p className="text-black!">Cor: <span className="text-gray-500">Vermelho</span></p>
                    </div>
                    <p className="font-semibold! text-black! text-2xl!">
                      {item.product.price}
                    </p>
                  </div>
                  <div className="w-3/12 flex flex-col justify-between items-end">
                    <button className="cursor-pointer" onClick={() => deleteProductToCart(item.product)}>
                      <Trash size={22} className="text-red-700" />
                    </button>
                    <div className="bg-gray-100 px-4 py-2 rounded-3xl flex justify-between w-10/12 items-center">
                      <button className="cursor-pointer" onClick={() => removeProductToCart(item.product)}>
                        <Minus size={18} />{" "}
                      </button>
                      <p>{item.total}</p>
                      <button className="cursor-pointer" onClick={() => addProductToCart(item.product)}>
                        {" "}
                        <Plus size={18} />{" "}
                      </button>
                    </div>
                  </div>
                </div>
                <hr className="border-gray-200 my-6" />
              </>
            )) : (
                <h3> Nenhum produto adicionado ao carrinho </h3>
            )
          }

          
        </div>
        <div className="w-5/12 border border-gray-200 rounded-2xl px-4 p-4">
          <p className="text-xl! font-bold! text-black!">Resumo do pedido</p>
          <div className="flex justify-between mt-4">
            <p>Subtotal</p>
            <p className="font-bold! text-black!">{total}</p>
          </div>
          <div className="flex justify-between mt-4">
            <p>Frete</p>
            <p className="font-bold! text-black!">R$ {amount ? shipping : 0}</p>
          </div>
          <hr className="border-gray-200 my-6" />
          <div className="flex justify-between mt-4">
            <p>Total</p>
            <p className="font-bold! text-black!">{ amount }</p>
          </div>
          <form className="flex gap-3 justify-between mt-6">
            <input type="text" name="cupom" className="bg-gray-100 rounded-3xl px-4 w-9/12" placeholder="Adicionar cupom"/>
            {
              amount ? (
                <button
                  className={`bg-black px-4 py-2 rounded-3xl text-white w-3/12 cursor-pointer` }
                >
                  Aplicar
                </button>
              ) : (
                <button
                  disabled
                  className={`bg-gray-400 px-4 py-2 rounded-3xl text-white w-3/12` }
                >
                  Aplicar
                </button>
              )
            }

          </form>
          {
            amount ? (
              <button type="button" className="bg-black px-4 py-3 rounded-3xl text-white w-full cursor-pointer mt-6 flex items-center gap-3 justify-center">
                <span>Realizar pagamento</span>
                <ArrowRight size={22} />
              </button>
            ) : (
              <button type="button" className="bg-gray-400 px-4 py-3 rounded-3xl text-white w-full mt-6 flex items-center gap-3 justify-center">
                <span>Realizar pagamento</span>
                <ArrowRight size={22} />
              </button>  
            )
          }

        </div>
      </section>
    </>
  )
}

export default Cart;