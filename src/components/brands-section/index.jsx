import Image from 'next/image';
import brands from '../../assets/brands';
import './style.scss';

const BrandsSection = () => {

    const ui = <section className="section brands-section">

        <div className="section-wrapper">

            <h3 className="section-title">
                Brands I worked with
            </h3>


            <div className="section-content">

                {
                    brands.map((brand, index) => {

                        return <Image unoptimized width={180} height={80} src={brand} alt='brand' className="brand-image" key={index} />

                    })
                }

            </div>


        </div>

    </section>;


    return ui;

};


export default BrandsSection;