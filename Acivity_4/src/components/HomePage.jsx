import { useEffect } from 'react'
import './HomePage.css'

function HomePage() {
  useEffect(() => {
    document.title = 'Home'
  }, [])

  return (
    <div className="home-page">
      <h1>Welcome to Price Checker</h1>
      
      <section className="concept-section">
        <h2>Key Concepts</h2>
        
        <div className="concept-card">
          <h3>Conditional Rendering</h3>
          <p>
            Conditional rendering in React allows you to render different content based on certain conditions. 
            In this app, we use conditional rendering to show or hide the BillingDetails component based on 
            whether the user has clicked the Calculate button. For example, the billing information is only 
            displayed when we have valid product data, using JavaScript ternary operators or logical AND (&&) operators.
          </p>
          <code>&#123;showBilling && &lt;BillingDetails /&gt;&#125;</code>
        </div>

        <div className="concept-card">
          <h3>useEffect Hook</h3>
          <p>
            The useEffect hook allows you to perform side effects in functional components. Side effects might 
            include fetching data, updating the document title, or setting up event listeners. In this app, 
            we use useEffect to automatically update the document title when a page loads. The hook accepts a 
            callback function and a dependency array. When the dependency array is empty [], the effect runs 
            only once when the component mounts.
          </p>
          <code>useEffect(() =&gt; &#123; ... &#125;, [])</code>
        </div>

        <div className="concept-card">
          <h3>React Router Components</h3>
          <p>
            React Router enables client-side routing in single-page applications. Key components include:
          </p>
          <ul>
            <li><strong>BrowserRouter:</strong> Wraps your app and enables routing</li>
            <li><strong>Routes:</strong> Container for all Route components</li>
            <li><strong>Route:</strong> Maps a URL path to a component</li>
            <li><strong>Link:</strong> Navigation element (like &lt;a&gt; but for client-side routing)</li>
            <li><strong>Outlet:</strong> Renders the matched child route component</li>
          </ul>
          <p>
            Together, these components allow seamless navigation without full page reloads, improving user experience.
          </p>
        </div>
      </section>
    </div>
  )
}

export default HomePage
