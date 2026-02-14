let plantprix1=8
 let plantprix2=10
 let plantprix3=15

function Cart(){
  return <div>
  <ul>
    <li> monstera {plantprix1} f</li> 
  <li> bouqet de fleurs  {plantprix2}f</li>
  <li>lierre{plantprix3}f</li>
    </ul>
  Total :{plantprix1+plantprix2+plantprix3}f
    </div>
}
export default Cart;