"use client"

import React, { useEffect } from 'react'
import Header from './_components/Header'
import Banner from "./_components/Banner"
import Information from "./_components/Information"
import Articles from "./_components/Article"
import Footers from "./_components/Footer"
import Menu from "./_components/Menu"
import { useKindeBrowserClient } from '@kinde-oss/kinde-auth-nextjs'

function Dashboard() {
  const { user }: any = useKindeBrowserClient()

  useEffect(() => {
    if (user) {
      storeUserInfo()
    }
  }, [user])

  const storeUserInfo = async () => {
    if (user) {
      const userInfo = {
        fullName: user.given_name && user.family_name 
          ? `${user.given_name} ${user.family_name}`
          : user.given_name || "Unknown",
        username: user.given_name ? user.given_name.toLowerCase() : "unknown",
        email: user.email || "unknown@example.com",
        gender: "other",
        bio: "I love ASL"
      }

      try {
        const response = await fetch('/api/store-user-info', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(userInfo),
        })

        if (!response.ok) {
          throw new Error('Failed to store user information')
        }

        console.log('User information stored successfully')
      } catch (error) {
        console.error('Error storing user information:', error)
      }
    }
  }

  return (
    <div>
      <Header />
      <Banner />
      <Menu />
      <Information />
      <Articles />
      <Footers />
    </div>
  )
}

export default Dashboard

