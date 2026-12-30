import{j as t}from"./iframe-_V_tPNbu.js";import{I as m}from"./index-Dc02vfgU.js";import{A as n}from"./index-D1rdgFiL.js";import{U as o,h as p}from"./index-68H6Ox86.js";import{G as a}from"./index-CXnbNapK.js";import{T as d}from"./index-CFYeYpbK.js";import{L as s}from"./ListItemAvatar-DGWA7GkK.js";import{L as c,a as l}from"./ListItemText-Dphx_TNK.js";import{L as u}from"./ListItem-C74eqk0D.js";import{L}from"./ListItemButton-BPFk4NDD.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-fLRJFJQt.js";import"./memoTheme-CsHmMPUE.js";import"./styled-BH-daXV_.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-CVpEpMG8.js";import"./useTimeout-DYSSCi7u.js";import"./TransitionGroupContext-fJVsnzoj.js";import"./useForkRef-DXb_IRe8.js";import"./useEventCallback-CtuUkkIn.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Ws0NZtD9.js";import"./Tooltip-CvZjbELS.js";import"./useTheme-CQICXBr8.js";import"./useSlot-B6UVnGSk.js";import"./mergeSlotProps-BfGnA3L-.js";import"./useControlled-y3onKYkc.js";import"./getReactElementRef-BWC7vJWY.js";import"./Portal-BMA4MY9e.js";import"./utils-C1fWSyf-.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BfaVqLJV.js";import"./Button-2sGgSvHd.js";import"./index-CqY_srnR.js";import"./index-BQWpFByb.js";import"./___vite-browser-external_commonjs-proxy-BxA17uP2.js";import"./index-CY8VLdQ2.js";import"./Avatar-C1W9Vlni.js";import"./createSvgIcon-C6pKBq18.js";import"./SvgIcon-y-AU92L8.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-CagGKdFO.js";import"./Grid-mEkKdiO4.js";import"./isMuiElement-BPOjIxBP.js";import"./styled-C-pQrIdW.js";import"./Stack-DCZjGrgH.js";import"./Container-Bxcd6BfG.js";import"./Typography-CYtYx1x6.js";import"./List-BZ5l733g.js";import"./ListItemText-bSYHZdZV.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-CEOtNT60.js";import"./ListItemButton-YKUBqDUf.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: (args: ListItemAvatarProps) => <ListItemAvatar {...args}>
      <Avatar size="m">
        <UserIcon />
      </Avatar>
    </ListItemAvatar>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Grid container spacing={8}>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-default-spacing-header">
          Default Spacing
        </Typography>
        <List aria-labelledby="users-default-spacing-header">
          {[0, 1, 2, 3].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
      <Grid size={{
      xs: 12,
      sm: 6
    }}>
        <Typography variant="h6" component="div" id="users-dense-spacing-header">
          Dense Spacing
        </Typography>
        <List dense aria-labelledby="users-dense-spacing-header">
          {[4, 5, 6, 7].map(value => <ListItem key={value} disablePadding secondaryAction={<IconButton title="message">
                  <MailIcon />
                </IconButton>}>
              <ListItemButton>
                <ListItemAvatar>
                  <Avatar size="m">
                    <UserIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary="List item" secondary="Secondary" />
              </ListItemButton>
            </ListItem>)}
        </List>
      </Grid>
    </Grid>
}`,...i.parameters?.docs?.source}}};const gt=["_ListItemAvatar","_UserList"];export{e as _ListItemAvatar,i as _UserList,gt as __namedExportsOrder,It as default};
