import styles from './Nav.module.css'
function Nav(){
    return(
       <div className={styles.hm}>
        <h2 id={styles.hh}>MY APP</h2>
        <nav className={styles.kk}>
            <a>HOME   </a>  
            <a>PRICING     </a>  
            <a>CONTACT    </a>  
        </nav>
        </div>
    );
}
export default Nav