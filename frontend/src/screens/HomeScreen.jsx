
import { Row, Col } from "react-bootstrap"
import Product from '../components/Product'
import Loader from "../components/Loader";
import Message from "../components/Message";
import { useSelector } from "react-redux";
import {useGetProductsQuery} from '../slices/productsApiSlice';


const HomeScreen =() => {

    const{ cartItems }= useSelector((state)=> state.cart);
    const {data:products, isLoading, error} = useGetProductsQuery();
    return (
        <>
        {isLoading ? (
            <Loader/>
        ) : error ? (<Message variant='danger'>{error?.data?.message || error.error}</Message>)
         : (<>
        
        <h1>Latest Products :</h1>
        <Row>
            {products.map((product, index)=> (
        <Col key={product._id} sm={12} md={6} lg={4} xl={3} >

         
           
          <Product product= {product} />
             </Col>
            ))}
        </Row> 
        
        
        
        </>) }
       
        </>
    )
}
export default HomeScreen