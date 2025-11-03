import React from 'react'
import Layout from '../../components/layouts/Layout'
import "../../styles/HomeStyle.css"
import { Main } from './Main'
import { About } from './About'
import { MenuSection } from './Menu'
import { PromotionSection } from './Promotion'
import { ShopSection } from './Shop'
import { BlogSection } from './Blog'
import { ContactSection } from './Contact'
import { Header } from '../../components/layouts/Header'

export const Home = () => {
  return (
    <>
    <Header/>
    <Layout>
      <Main />
      <About />
      <MenuSection/>
      <PromotionSection/>
      <ShopSection/>
      <BlogSection/>
      <ContactSection/>
    </Layout>
    </>
  )
}
