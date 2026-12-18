import{j as t}from"./iframe-DPIDBWck.js";import{I as m}from"./index-CNxBg9jV.js";import{A as n}from"./index-B-lpp6op.js";import{U as o,h as p}from"./index-DTOgLFp5.js";import{G as a}from"./index-CpPYvARE.js";import{T as d}from"./index-CxnRf0hl.js";import{L as s}from"./ListItemAvatar-C_pI9Mqp.js";import{L as c,a as l}from"./ListItemText-BSK9IBuv.js";import{L as u}from"./ListItem-Cx1c4p5Z.js";import{L}from"./ListItemButton-D864M5xj.js";import"./preload-helper-PPVm8Dsz.js";import"./IconButton-Cb32zzHX.js";import"./memoTheme-DBsPLnub.js";import"./styled-CdpRYkrV.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./ButtonBase-CNUxOkgm.js";import"./useTimeout-Ce_hDtSe.js";import"./TransitionGroupContext-sGITzTat.js";import"./useForkRef-CjOgD4uQ.js";import"./useEventCallback-Cvcn2nIi.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BUxW8qxJ.js";import"./Tooltip-DJPXIvPn.js";import"./useTheme-BOBtT2jy.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useControlled-bGz3rx1x.js";import"./getReactElementRef-Bu5ztPH_.js";import"./Portal-BnIuM8fI.js";import"./utils-BfQMhbrI.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BxoN6Ngi.js";import"./Button-C0W4qkW3.js";import"./index-y6YzfKuP.js";import"./index-DI44QaaG.js";import"./___vite-browser-external_commonjs-proxy-DQ2ClMai.js";import"./index-CY8VLdQ2.js";import"./Avatar-DdTXO0eY.js";import"./createSvgIcon-DmMIJ1cz.js";import"./SvgIcon-Ba4eDOO_.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Box-C-laOXss.js";import"./Grid-H3BbQIAa.js";import"./isMuiElement-DmQ9ksBX.js";import"./styled-CFcWM8GC.js";import"./Stack-CGeqqk3E.js";import"./Container-CKDHRnu-.js";import"./Typography-Cf-IzA9C.js";import"./List-BkbC1Jtw.js";import"./ListItemText-oOdq1ZT2.js";import"./listItemTextClasses-D_J2aVaO.js";import"./ListItem-PBB-NxX3.js";import"./ListItemButton-DvocPIDB.js";const It={title:"Components/List/ListItemAvatar",component:s,tags:["autodocs"],argTypes:{children:{control:!1}}},e={render:r=>t.jsx(s,{...r,children:t.jsx(n,{size:"m",children:t.jsx(o,{})})})},i={render:()=>t.jsxs(a,{container:!0,spacing:8,children:[t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-default-spacing-header",children:"Default Spacing"}),t.jsx(c,{"aria-labelledby":"users-default-spacing-header",children:[0,1,2,3].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]}),t.jsxs(a,{size:{xs:12,sm:6},children:[t.jsx(d,{variant:"h6",component:"div",id:"users-dense-spacing-header",children:"Dense Spacing"}),t.jsx(c,{dense:!0,"aria-labelledby":"users-dense-spacing-header",children:[4,5,6,7].map(r=>t.jsx(u,{disablePadding:!0,secondaryAction:t.jsx(m,{title:"message",children:t.jsx(p,{})}),children:t.jsxs(L,{children:[t.jsx(s,{children:t.jsx(n,{size:"m",children:t.jsx(o,{})})}),t.jsx(l,{primary:"List item",secondary:"Secondary"})]})},r))})]})]})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
