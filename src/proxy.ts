// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';

// export async function proxy(request: NextRequest) {
//   const token = request.cookies.get('anonymous_token')?.value;

//   const response = NextResponse.next();

//   if (!token) {
//     try {
//       const railsRes = await fetch(
//         process.env.API_BASE_URL + '/anonymous_user',
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         }
//       );

//       if (railsRes.ok) {
//         const data = await railsRes.json();
//         const newToken = data.anonymous_token;

//         response.cookies.set({
//           name: 'anonymous_token',
//           value: newToken,
//           httpOnly: true,
//           secure: process.env.NODE_ENV === 'production',
//           sameSite: 'lax',
//           path: '/',
//           maxAge: 60 * 60 * 24 * 365,
//         });
//       }
//     } catch (error) {
//       console.error('Failed to issue guest token:', error);
//     }
//   }
//   return response;
// }

// export const config = {
//   matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
// };
