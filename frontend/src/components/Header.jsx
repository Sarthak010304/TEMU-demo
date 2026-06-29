import {Badge, Navbar,Nav,Container, NavbarBrand, NavbarCollapse} from 'react-bootstrap'
import {FaShoppingCart,FaUser} from 'react-icons/fa'
import logo from '../assets/temu-image-520x520-c-default.webp'
import {LinkContainer} from 'react-router-bootstrap'
import { useSelector } from 'react-redux'
const Header = () => {
    const{cartItems} = useSelector((state)=> state.cart);
    return (
        <header>
            <Navbar style={{backgroundColor: '#ff6600'}} variant='dark' expand="md" collapseOnSelect>

               <Container>
                <LinkContainer to='/'>
                    <Navbar.Brand >
                    <img src={logo} alt='TEMU' style={{width:'50px'}} className='me-4' />
                    TEMU
                    </Navbar.Brand>
                    </LinkContainer>

                    <Navbar.Toggle aria-controls='basic-navbar-nav'/>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className='ms-auto'>
                            <LinkContainer to='/cart'>
                           
                            <Nav.Link ><FaShoppingCart/>Cart
                            {
                                cartItems.length > 0 && (
                                    <Badge pill bg= 'success' style={{marginLeft:'5px' }}>
                                        {cartItems.reduce((a, c) => a + c.qty, 0) }
                                    </Badge>
                                )
                            }
                            </Nav.Link>
                            </LinkContainer>
                            <LinkContainer to='/login'>
                             <Nav.Link><FaShoppingCart/>Sign In</Nav.Link>
                            
                            </LinkContainer>

                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </header>


    )


}
export default Header