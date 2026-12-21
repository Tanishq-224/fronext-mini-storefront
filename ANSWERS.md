Assessment Answers

Part C: React Concepts

1. Keys & List :

- React need Keys to Uniquely identify the entities in a object weather it is fetched or getting removed. Mainly key in list helps in fetching data correctly as data are mainly fetched using loops.

2. Controlled vs Uncontrolled Components :

- In controlled Components the form values are managed using states where in uncontrolled component the form value is managed by dom using use ref.

I have used controlled component in search box as gettting data using useRef can cause bugs. in SearchResults.jsx i have used fetch results function to controll the input given by the use and make api call based on that.

3. useEffect & cleanup:
   -useEffect() is a react hook which is mainly used to manage rerenders it has a dependency array and when any entity present in the dependency array changes it refresh the whole page to get updated data.

4. Props vs state:
   -Propes are read only values which is passed from parent to child while the state is managable within a component to update data throughout the whole component.

5. Never mutate state directly:

6. Loading & errors:

- The errors can be handled by using Try/Catch blocks and for loading if the request fails i will show a pop up with clear indication that unable to fetch data due to respective reason.

Part D — Debugging / code review

D1 — Missing list key / wrong key

function ProductList({ products }) {
return (
<ul>
{products.map((p, i) => (

      ))}
    </ul>

);
}

correct :

function ProductList({ products }) {
return (
<ul>
{products.map((product) => (
<ProductCard key={product._id} product={product} />
))}
</ul>
);
}



D2 — Stale state / missing effect dependency



function ProductDetail({ slug }) {
  const [product, setProduct] = useState(null);
  useEffect(() => {
    fetch(`https://api.fronextgroup.com/api/v1/products/slug/${slug}`)
      .then((r) => r.json())
      .then((d) => setProduct(d.data));
  }, []); // only runs once, even when slug changes
}

function ProductDetail({ slug }) {
  const [product, setProduct] = useState(null);
  useEffect(() => {
    fetch(`https://api.fronextgroup.com/api/v1/products/slug/${slug}`)
      .then((r) => r.json())
      .then((d) => setProduct(d.data));
  }, []); // only runs once, even when slug changes
}