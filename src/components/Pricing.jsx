import styles from './Pricing.module.css'
function Pricing(){
    return(
<div className={styles.h}>
    <div className={styles.m}> 
    <h2>Pricing Plans</h2>
    <h3>Basic</h3>
    <p>$499</p>
    <p>1 User</p>
    <p>5 Projects</p>
    <p>Email Support</p>
    <button>Choose Plan</button>
    </div>
    <div className={styles.m}> 
    <h3>Standard</h3>
    <p>$999 /month</p>
    <p>5 Users</p>
    <p>20 Projects</p>
    <p>Priority Support</p>
    <button>Choose Plan</button>
    </div>
    <div className={styles.m}>
    <h3>Premium</h3>
    <p>$1499/month</p>
    <p>unlimited Users</p>
    <p>unlimited Projects</p>
    <p>24/7Support</p>
    <button>Choose Plan</button>
    </div>
 </div>
    );

}
export default Pricing